// OS Security Live Battle — Real-Time 1v1 Synchronized Quiz Engine
import {
  db,
  ensureSignedIn,
  doc,
  collection,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp
} from "./firebase-init.js";

const QUESTIONS = window.OS_SEC_QUESTIONS || [];
const CHAPTERS = window.OS_SEC_CHAPTERS || [];
const LEVELS = window.OS_SEC_LEVELS || [];
const Q_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

const AVATARS = ["🛡️", "⚡", "🦊", "🧠", "🔥", "👾", "👑", "🐉"];
const LOBBY_REACTIONS = [
  { emoji: "👋", label: "يلا بينا!" },
  { emoji: "🔥", label: "جاهزلك!" },
  { emoji: "😂", label: "هتخسر!" },
  { emoji: "🧠", label: "مذاكر 100%" }
];
const REVEAL_REACTIONS = [
  { emoji: "🔥", label: "عاش!" },
  { emoji: "😱", label: "يا ساتر!" },
  { emoji: "⚡", label: "أسرع منك!" },
  { emoji: "😂", label: "لبست الفخ!" },
  { emoji: "👏", label: "برافو!" }
];

function getPoolForSource(source) {
  if (source === "all") return QUESTIONS.slice();
  if (source === "trainerv7") return QUESTIONS.filter((q) => q.trainerV7);
  if (source === "bank50") return QUESTIONS.filter((q) => q.bankScenarioNum);
  if (source === "part1") return QUESTIONS.filter((q) => (q.part ? q.part === "Part 1" : q.chapter <= 3));
  if (source === "part2") return QUESTIONS.filter((q) => (q.part ? q.part === "Part 2" : q.chapter >= 4));
  if (source.startsWith("level")) {
    const lv = Number(source.replace("level", ""));
    return QUESTIONS.filter((q) => q.level === lv);
  }
  if (source.startsWith("chapter")) {
    const ch = Number(source.replace("chapter", ""));
    return QUESTIONS.filter((q) => q.chapter === ch);
  }
  return QUESTIONS.slice();
}

const SOURCE_OPTIONS = [
  { value: "all", label: `🔥 كل الأسئلة (${QUESTIONS.length} سؤال — المنهج + بنك الـ 50 + Trainer v7)` },
  { value: "trainerv7", label: `🧪 أسئلة Trainer v7 فقط (${getPoolForSource("trainerv7").length} سؤال)` },
  { value: "bank50", label: `📚 بنك الأسئلة الـ 50 الأصلي فقط (Ali Tito — ${getPoolForSource("bank50").length} سؤال)` },
  { value: "part1", label: `📘 أسئلة Part 1 فقط (${getPoolForSource("part1").length} سؤال)` },
  { value: "part2", label: `📙 أسئلة Part 2 فقط (${getPoolForSource("part2").length} سؤال)` },
  { value: "level1", label: `🟢 المستوى 1: الأساسيات (${getPoolForSource("level1").length} سؤال)` },
  { value: "level2", label: `🔵 المستوى 2: الفهم والتطبيق (${getPoolForSource("level2").length} سؤال)` },
  { value: "level3", label: `🟠 المستوى 3: سيناريوهات واقعية (${getPoolForSource("level3").length} سؤال)` },
  { value: "level4", label: `🔴 المستوى 4: تحدي الامتحان والتركات (${getPoolForSource("level4").length} سؤال)` },
  ...CHAPTERS.map((c) => ({
    value: `chapter${c.id}`,
    label: `📖 الفصل ${c.id}: ${c.name} (${getPoolForSource(`chapter${c.id}`).length} سؤال)`
  }))
];

// Client Runtime State
const state = {
  uid: null,
  playerName: localStorage.getItem("os_battle_name") || "",
  playerAvatar: localStorage.getItem("os_battle_avatar") || "🛡️",
  lightMode: localStorage.getItem("os_battle_light") === "true",
  clockOffsetMs: 0, // serverTime - Date.now()

  roomId: null,
  room: null,
  answersMap: new Map(), // key: `${matchRound}_${qIndex}_${uid}` -> answer doc
  unsubRoom: null,
  unsubAnswers: null,

  timerInterval: null,
  lastTimerSec: null,
  submittingAnswer: false,
  advancingRound: false,
  showArOverride: false,
  lastReactionIdShown: null,
  lastRevealSoundKey: null,
  lastFinishCelebratedRound: -1,
  urlRoomCode: (new URLSearchParams(window.location.search).get("room") || "").toUpperCase().replace(/[^A-Z2-9]/g, "").slice(0, 6)
};

// ==================== HELPERS ====================
function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous 0/O/1/I
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showToast(msg) {
  const stack = document.getElementById("toastStack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function setConnStatus(ok, text) {
  const el = document.getElementById("connStatus");
  if (!el) return;
  el.className = "conn-pill " + (ok === true ? "ok" : ok === false ? "err" : "");
  el.textContent = text;
}

function nowServerMs() {
  return Date.now() + state.clockOffsetMs;
}

function isHost() {
  return Boolean(state.room && state.uid && state.room.hostUid === state.uid);
}

function isGuest() {
  return Boolean(state.room && state.uid && state.room.guestUid === state.uid);
}

function getAnswer(matchRound, qIndex, uid) {
  if (!uid) return null;
  return state.answersMap.get(`${matchRound}_${qIndex}_${uid}`) || null;
}

function computeTotals(matchRound) {
  const r = state.room;
  const res = {
    host: { score: 0, correct: 0, totalTime: 0, count: 0, streak: 0, bestStreak: 0 },
    guest: { score: 0, correct: 0, totalTime: 0, count: 0, streak: 0, bestStreak: 0 }
  };
  if (!r || !Array.isArray(r.questionPlan)) return res;

  const maxIdx = r.status === "playing" ? r.currentIndex : r.questionPlan.length;
  for (let i = 0; i < maxIdx; i++) {
    const ha = getAnswer(matchRound, i, r.hostUid);
    const ga = getAnswer(matchRound, i, r.guestUid);
    if (ha) {
      res.host.score += ha.points;
      res.host.count++;
      if (ha.choice >= 0) res.host.totalTime += ha.timeTakenMs;
      if (ha.isCorrect) {
        res.host.correct++;
        res.host.streak++;
        if (res.host.streak > res.host.bestStreak) res.host.bestStreak = res.host.streak;
      } else res.host.streak = 0;
    }
    if (ga) {
      res.guest.score += ga.points;
      res.guest.count++;
      if (ga.choice >= 0) res.guest.totalTime += ga.timeTakenMs;
      if (ga.isCorrect) {
        res.guest.correct++;
        res.guest.streak++;
        if (res.guest.streak > res.guest.bestStreak) res.guest.bestStreak = res.guest.streak;
      } else res.guest.streak = 0;
    }
  }
  return res;
}

function getCurrentStreakBefore(uid, matchRound, qIndex) {
  let s = 0;
  for (let i = qIndex - 1; i >= 0; i--) {
    const a = getAnswer(matchRound, i, uid);
    if (a && a.isCorrect) s++;
    else break;
  }
  return s;
}

async function calibrateClock(roomId) {
  try {
    const ref = doc(db, "rooms", roomId, "clock", state.uid);
    const t0 = Date.now();
    await setDoc(ref, { ts: serverTimestamp() });
    const snap = await getDoc(ref);
    const t1 = Date.now();
    if (snap.exists() && snap.data().ts) {
      const serverMs = snap.data().ts.toMillis();
      const midLocal = Math.round((t0 + t1) / 2);
      state.clockOffsetMs = serverMs - midLocal;
    }
  } catch (_) {
    state.clockOffsetMs = 0;
  }
}

// ==================== ROOM ACTIONS ====================
async function createRoom() {
  const name = (state.playerName || "").trim();
  if (!name) {
    showToast("✍️ اكتب اسمك الأول قبل ما تنشئ الغرفة!");
    const inp = document.getElementById("inpName");
    if (inp) inp.focus();
    return;
  }
  localStorage.setItem("os_battle_name", name);
  localStorage.setItem("os_battle_avatar", state.playerAvatar);

  const btn = document.getElementById("btnCreateRoom");
  if (btn) btn.disabled = true;

  try {
    let code = generateRoomCode();
    // Ensure code doesn't collide
    const existing = await getDoc(doc(db, "rooms", code));
    if (existing.exists()) code = generateRoomCode();

    const roomData = {
      code,
      hostUid: state.uid,
      guestUid: null,
      hostName: name.slice(0, 24),
      guestName: null,
      hostAvatar: state.playerAvatar,
      guestAvatar: null,
      status: "waiting",
      settings: {
        source: "all",
        questionCount: 15,
        timerSeconds: 25,
        speedBonus: true,
        englishOnly: false
      },
      questionPlan: [],
      currentIndex: 0,
      matchRound: 0,
      roundStartedAt: null,
      hostReadyNext: false,
      guestReadyNext: false,
      lastReaction: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    await setDoc(doc(db, "rooms", code), roomData);
    await calibrateClock(code);
    subscribeToRoom(code);
    updateUrlRoom(code);
    window.SoundFX.click();
    showToast(`✅ تم إنشاء الغرفة ${code}! ابعت الرابط لصاحبك`);
  } catch (err) {
    console.error(err);
    showToast("❌ حصل خطأ أثناء إنشاء الغرفة — تأكد من الإنترنت وحاول تاني");
    if (btn) btn.disabled = false;
  }
}

async function joinRoom(rawCode) {
  const name = (state.playerName || "").trim();
  const code = (rawCode || "").trim().toUpperCase().replace(/[^A-Z2-9]/g, "");
  if (!name) {
    showToast("✍️ اكتب اسمك الأول!");
    const inp = document.getElementById("inpName");
    if (inp) inp.focus();
    return;
  }
  if (code.length !== 6) {
    showToast("🔢 كود الغرفة لازم يكون 6 حروف وأرقام!");
    return;
  }
  localStorage.setItem("os_battle_name", name);
  localStorage.setItem("os_battle_avatar", state.playerAvatar);

  const btn = document.getElementById("btnJoinRoom");
  if (btn) btn.disabled = true;

  try {
    const ref = doc(db, "rooms", code);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      showToast("❌ مفيش غرفة بالكود ده! اتأكد من الكود من صاحبك");
      if (btn) btn.disabled = false;
      return;
    }
    const r = snap.data();

    // Rejoin if already participant
    if (r.hostUid === state.uid || r.guestUid === state.uid) {
      await calibrateClock(code);
      subscribeToRoom(code);
      updateUrlRoom(code);
      return;
    }

    if (r.status !== "waiting") {
      showToast("⏳ المنافسة في الغرفة دي بدأت بالفعل!");
      if (btn) btn.disabled = false;
      return;
    }
    if (r.guestUid) {
      showToast("🚫 الغرفة ممتلئة بالفعل (فيها لاعبين)!");
      if (btn) btn.disabled = false;
      return;
    }

    await updateDoc(ref, {
      guestUid: state.uid,
      guestName: name.slice(0, 24),
      guestAvatar: state.playerAvatar,
      updatedAt: serverTimestamp()
    });
    await calibrateClock(code);
    subscribeToRoom(code);
    updateUrlRoom(code);
    window.SoundFX.correct(2);
    showToast(`🚀 دخلت غرفة ${r.hostName} بنجاح!`);
  } catch (err) {
    console.error(err);
    showToast("❌ تعذر الدخول للغرفة — حاول مرة تانية");
    if (btn) btn.disabled = false;
  }
}

function updateUrlRoom(code) {
  try {
    const url = new URL(window.location.href);
    if (code) url.searchParams.set("room", code);
    else url.searchParams.delete("room");
    window.history.replaceState({}, "", url.toString());
  } catch (_) {}
}

function leaveRoom() {
  stopTimer();
  const prevRoom = state.room;
  const prevId = state.roomId;
  if (state.unsubRoom) { state.unsubRoom(); state.unsubRoom = null; }
  if (state.unsubAnswers) { state.unsubAnswers(); state.unsubAnswers = null; }

  // If guest leaves during waiting lobby, vacate slot cleanly
  if (prevRoom && prevId && prevRoom.status === "waiting" && prevRoom.guestUid === state.uid) {
    updateDoc(doc(db, "rooms", prevId), {
      guestUid: null,
      guestName: null,
      guestAvatar: null,
      updatedAt: serverTimestamp()
    }).catch(() => {});
  }

  state.roomId = null;
  state.room = null;
  state.answersMap.clear();
  state.urlRoomCode = "";
  updateUrlRoom(null);
  render();
}

function subscribeToRoom(roomId) {
  if (state.unsubRoom) state.unsubRoom();
  if (state.unsubAnswers) state.unsubAnswers();
  state.roomId = roomId;
  state.answersMap.clear();
  state.lastReactionIdShown = null;
  state.lastRevealSoundKey = null;
  state.lastFinishCelebratedRound = -1;

  state.unsubRoom = onSnapshot(doc(db, "rooms", roomId), (snap) => {
    if (!snap.exists()) {
      showToast("الغرفة لم تعد موجودة");
      leaveRoom();
      return;
    }
    const prevIdx = state.room ? state.room.currentIndex : -1;
    const prevStatus = state.room ? state.room.status : null;
    state.room = snap.data();

    // Reset per-question UI overrides when advancing
    if (state.room.currentIndex !== prevIdx || state.room.status !== prevStatus) {
      state.showArOverride = false;
      state.submittingAnswer = false;
      state.advancingRound = false;
    }

    // Show live emoji reaction toast
    const rx = state.room.lastReaction;
    if (rx && rx.id && rx.id !== state.lastReactionIdShown) {
      state.lastReactionIdShown = rx.id;
      const senderName = rx.uid === state.room.hostUid ? state.room.hostName : (state.room.guestName || "صاحبك");
      showToast(`${rx.emoji} ${senderName}: ${rx.label}`);
    }

    evaluateRoundTransitions();
    render();
    syncTimerLoop();
  }, (err) => {
    console.error("Room snapshot error:", err);
    showToast("⚠️ انقطع الاتصال بالغرفة مؤقتاً...");
  });

  state.unsubAnswers = onSnapshot(collection(db, "rooms", roomId, "answers"), (qs) => {
    state.answersMap.clear();
    qs.forEach((d) => state.answersMap.set(d.id, d.data()));
    evaluateRoundTransitions();
    render();
  }, (err) => {
    console.error("Answers snapshot error:", err);
  });
}

// ==================== HOST GAME STATE ORCHESTRATION ====================
async function updateSettings(patch) {
  if (!isHost() || !state.room || state.room.status !== "waiting") return;
  const next = { ...state.room.settings, ...patch };
  const maxAvail = getPoolForSource(next.source).length;
  if (next.questionCount > maxAvail) next.questionCount = Math.max(5, Math.min(300, maxAvail));
  state.room.settings = next;
  try {
    await updateDoc(doc(db, "rooms", state.roomId), {
      settings: next,
      updatedAt: serverTimestamp()
    });
  } catch (e) {
    console.error(e);
  }
}

async function startGame() {
  if (!isHost() || !state.room || !state.room.guestUid) return;
  const s = state.room.settings;
  const pool = shuffle(getPoolForSource(s.source));
  const count = Math.min(s.questionCount, pool.length, 300);
  const chosen = pool.slice(0, count);

  const plan = chosen.map((q) => ({
    id: q.id,
    order: shuffle([0, 1, 2, 3])
  }));

  try {
    await updateDoc(doc(db, "rooms", state.roomId), {
      status: "playing",
      questionPlan: plan,
      currentIndex: 0,
      roundStartedAt: serverTimestamp(),
      hostReadyNext: false,
      guestReadyNext: false,
      updatedAt: serverTimestamp()
    });
    window.SoundFX.fanfare();
  } catch (e) {
    console.error(e);
    showToast("❌ تعذر بدء الجولة — حاول تاني");
  }
}

async function submitMyAnswer(displayChoiceIdx, timedOut = false) {
  const r = state.room;
  if (!r || r.status !== "playing" || state.submittingAnswer) return;
  const qIndex = r.currentIndex;
  const matchRound = r.matchRound;
  if (getAnswer(matchRound, qIndex, state.uid)) return;

  state.submittingAnswer = true;
  const planItem = r.questionPlan[qIndex];
  const q = Q_BY_ID.get(planItem.id);
  const order = planItem.order; // displayIdx -> originalIdx
  const originalChoice = displayChoiceIdx >= 0 ? order[displayChoiceIdx] : -1;
  const isCorrect = !timedOut && originalChoice === q.answer;

  const isInfinity = r.settings.timerSeconds === 0;
  const roundMs = r.settings.timerSeconds * 1000;
  const startedMs = r.roundStartedAt ? r.roundStartedAt.toMillis() : nowServerMs();
  const rawElapsedMs = Math.max(0, nowServerMs() - startedMs);
  const elapsedMs = isInfinity ? Math.min(86400000, rawElapsedMs) : Math.min(roundMs, rawElapsedMs);
  const timeLeftMs = isInfinity ? 0 : Math.max(0, roundMs - elapsedMs);

  let points = 0;
  if (isCorrect) {
    if (r.settings.speedBonus) {
      const speedBonus = isInfinity
        ? Math.round(50 * Math.max(0, 60000 - elapsedMs) / 60000)
        : Math.round(50 * (timeLeftMs / roundMs));
      const prevStreak = getCurrentStreakBefore(state.uid, matchRound, qIndex);
      const streakBonus = prevStreak >= 2 ? 15 : 0;
      points = 100 + speedBonus + streakBonus;
    } else {
      points = 1;
    }
  }

  const ansId = `${matchRound}_${qIndex}_${state.uid}`;
  try {
    await setDoc(doc(db, "rooms", state.roomId, "answers", ansId), {
      matchRound,
      qIndex,
      uid: state.uid,
      choice: displayChoiceIdx,
      isCorrect,
      points,
      timeTakenMs: Math.round(elapsedMs),
      answeredAt: serverTimestamp()
    });
    window.SoundFX.click();
  } catch (e) {
    console.error("Answer submit error:", e);
    state.submittingAnswer = false;
    showToast("⚠️ مشكلة في إرسال إجابتك — حاول تاني");
  }
}

function evaluateRoundTransitions() {
  const r = state.room;
  if (!r) return;

  // 1. Both answered during 'playing' -> Host moves status to 'reveal'
  if (r.status === "playing") {
    const ha = getAnswer(r.matchRound, r.currentIndex, r.hostUid);
    const ga = getAnswer(r.matchRound, r.currentIndex, r.guestUid);
    if (ha && ga && isHost() && !state.advancingRound) {
      state.advancingRound = true;
      updateDoc(doc(db, "rooms", state.roomId), {
        status: "reveal",
        hostReadyNext: false,
        guestReadyNext: false,
        updatedAt: serverTimestamp()
      }).catch((e) => {
        console.error(e);
        state.advancingRound = false;
      });
    }
  }

  // 2. Play sound ONCE when entering reveal
  if (r.status === "reveal") {
    const key = `${r.matchRound}_${r.currentIndex}`;
    if (state.lastRevealSoundKey !== key) {
      state.lastRevealSoundKey = key;
      const myAns = getAnswer(r.matchRound, r.currentIndex, state.uid);
      if (myAns && myAns.isCorrect) window.SoundFX.correct(3);
      else window.SoundFX.wrong();
    }

    // Auto-advance as soon as BOTH players click Ready!
    if (r.hostReadyNext && r.guestReadyNext && isHost() && !state.advancingRound) {
      advanceToNextQuestion();
    }
  }

  // 3. Celebrate once when finished
  if (r.status === "finished" && state.lastFinishCelebratedRound !== r.matchRound) {
    state.lastFinishCelebratedRound = r.matchRound;
    window.SoundFX.fanfare();
    window.SoundFX.confetti();
  }
}

async function toggleMyReadyNext() {
  const r = state.room;
  if (!r || r.status !== "reveal") return;
  const field = isHost() ? "hostReadyNext" : "guestReadyNext";
  try {
    await updateDoc(doc(db, "rooms", state.roomId), {
      [field]: true,
      updatedAt: serverTimestamp()
    });
    window.SoundFX.click();
  } catch (e) {
    console.error(e);
  }
}

async function advanceToNextQuestion() {
  const r = state.room;
  if (!isHost() || !r || state.advancingRound) return;
  state.advancingRound = true;
  const isLast = r.currentIndex + 1 >= r.questionPlan.length;
  try {
    if (isLast) {
      await updateDoc(doc(db, "rooms", state.roomId), {
        status: "finished",
        hostReadyNext: false,
        guestReadyNext: false,
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(doc(db, "rooms", state.roomId), {
        status: "playing",
        currentIndex: r.currentIndex + 1,
        roundStartedAt: serverTimestamp(),
        hostReadyNext: false,
        guestReadyNext: false,
        updatedAt: serverTimestamp()
      });
    }
  } catch (e) {
    console.error(e);
    state.advancingRound = false;
  }
}

async function triggerRematch() {
  const r = state.room;
  if (!isHost() || !r) return;
  try {
    await updateDoc(doc(db, "rooms", state.roomId), {
      status: "waiting",
      questionPlan: [],
      currentIndex: 0,
      matchRound: r.matchRound + 1,
      roundStartedAt: null,
      hostReadyNext: false,
      guestReadyNext: false,
      updatedAt: serverTimestamp()
    });
    window.SoundFX.click();
    showToast("🔄 يلا جولة تانية! عدّل الإعدادات واضغط ابدأ");
  } catch (e) {
    console.error(e);
  }
}

async function sendReaction(emoji, label) {
  if (!state.roomId || !state.uid) return;
  try {
    await updateDoc(doc(db, "rooms", state.roomId), {
      lastReaction: {
        uid: state.uid,
        emoji,
        label,
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
      },
      updatedAt: serverTimestamp()
    });
    window.SoundFX.click();
  } catch (e) {
    console.error(e);
  }
}

// ==================== SYNCHRONIZED TIMER ====================
function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function getSecondsLeft() {
  const r = state.room;
  if (!r || r.status !== "playing") return 0;
  const total = r.settings.timerSeconds;
  if (total === 0) return null; // Infinity timer (no countdown)
  if (!r.roundStartedAt) return total;
  const elapsedSec = (nowServerMs() - r.roundStartedAt.toMillis()) / 1000;
  return Math.max(0, Math.ceil(total - elapsedSec));
}

function syncTimerLoop() {
  stopTimer();
  const r = state.room;
  if (!r || r.status !== "playing") return;

  // Infinity timer mode: show ∞ and never auto-timeout
  if (r.settings.timerSeconds === 0) {
    const ring = document.getElementById("timerRing");
    const bar = document.getElementById("timerBarFill");
    if (ring) {
      ring.textContent = "∞";
      ring.className = "timer-ring";
    }
    if (bar) {
      bar.style.width = "100%";
      bar.style.background = "linear-gradient(90deg,#10b981,#38bdf8)";
    }
    return;
  }

  const tick = () => {
    if (!state.room || state.room.status !== "playing" || state.room.settings.timerSeconds === 0) {
      stopTimer();
      return;
    }
    const total = state.room.settings.timerSeconds;
    const left = getSecondsLeft();
    const ring = document.getElementById("timerRing");
    const bar = document.getElementById("timerBarFill");
    if (ring) {
      ring.textContent = left;
      ring.className = "timer-ring" + (left <= 4 ? " danger" : left <= 8 ? " warn" : "");
    }
    if (bar) {
      const pct = Math.max(0, Math.min(100, (left / total) * 100));
      bar.style.width = `${pct}%`;
      bar.style.background = left <= 4 ? "#f43f5e" : left <= 8 ? "#f59e0b" : "linear-gradient(90deg,#6366f1,#38bdf8)";
    }

    if (left <= 0) {
      const myAns = getAnswer(state.room.matchRound, state.room.currentIndex, state.uid);
      if (!myAns && !state.submittingAnswer) {
        submitMyAnswer(-1, true);
      }
      // Host fallback: if 2.5s passed after timer 0 and opponent disconnected/stalled, still force reveal!
      const startedMs = state.room.roundStartedAt ? state.room.roundStartedAt.toMillis() : nowServerMs();
      if (isHost() && nowServerMs() - startedMs > (total + 2.5) * 1000 && !state.advancingRound) {
        state.advancingRound = true;
        updateDoc(doc(db, "rooms", state.roomId), {
          status: "reveal",
          hostReadyNext: false,
          guestReadyNext: false,
          updatedAt: serverTimestamp()
        }).catch(() => { state.advancingRound = false; });
      }
    }
  };

  tick();
  state.timerInterval = setInterval(tick, 250);
}

// ==================== RENDERING ====================
function render() {
  const root = document.getElementById("appRoot");
  if (!state.uid) return;

  if (!state.room) root.innerHTML = renderLanding();
  else if (state.room.status === "waiting") root.innerHTML = renderLobby();
  else if (state.room.status === "playing" || state.room.status === "reveal") root.innerHTML = renderMatch();
  else if (state.room.status === "finished") root.innerHTML = renderFinished();

  bindEvents();
}

function renderLanding() {
  const hasInvite = state.urlRoomCode.length === 6;
  return `
    <div class="hero-card">
      <div class="pill" style="margin-bottom:10px;">⚔️ مسابقة أونلاين لحظية — نفس السؤال ونفس التايمر على الجهازين!</div>
      <h1>تحدّى صاحبك في <span class="en">OS Security</span> لايف! 🔥</h1>
      <p>
        اعمل غرفة في ثانية، ابعتله الرابط على واتساب، وهتشوفوا نفس السؤال في نفس اللحظة بتايمر متزامن — والإجابة الصح مبتظهرش غير لما <strong>إنتوا الاتنين تجاوبوا</strong>، وفي الآخر نشوف مين ملك المادة! 🏆
      </p>
    </div>

    ${hasInvite ? `<div class="invite-alert">🎉 صاحبك بعتلك دعوة للغرفة <span class="en" style="font-size:18px;letter-spacing:3px;">${state.urlRoomCode}</span>! اكتب اسمك تحت واضغط «دخول المنافسة» فوراً 🚀</div>` : ""}

    <div class="card" style="margin-bottom:18px;">
      <div style="font-size:16px;font-weight:900;margin-bottom:10px;text-align:center;">👤 عرّف بنفسك الأول (اسمك ورمزك في المنافسة)</div>
      <div style="max-width:440px;margin:0 auto;">
        <input class="input" id="inpName" maxlength="24" placeholder="اكتب اسمك هنا (مثلاً: عمرو أو أحمد)..." value="${escapeHtml(state.playerName)}" style="text-align:center;" />
        <div class="avatar-picker">
          ${AVATARS.map((av) => `<button type="button" class="avatar-opt ${state.playerAvatar === av ? "selected" : ""}" data-av="${av}">${av}</button>`).join("")}
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card" style="border-top:4px solid var(--primary);display:flex;flex-direction:column;gap:12px;${hasInvite ? "opacity:0.8;" : ""}">
        <div style="font-size:20px;font-weight:900;">🏆 إنشاء غرفة جديدة</div>
        <div style="font-size:14px;color:var(--text-muted);flex:1;">
          إنت اللي هتختار الأسئلة (271 سؤال: المنهج كله / Trainer v7 / بنك الـ 50 / Part 1 أو 2 / مستوى أو فصل معين) ومدة التايمر، وهتاخد رابط مباشر تبعته لصاحبك على واتساب!
        </div>
        <button class="btn btn-primary btn-full" id="btnCreateRoom">✨ أنشئ غرفة وخد الرابط</button>
      </div>

      <div class="card" style="border-top:4px solid var(--emerald);display:flex;flex-direction:column;gap:12px;${hasInvite ? "border-color:#10b981;box-shadow:0 0 28px rgba(16,185,129,0.22);" : ""}">
        <div style="font-size:20px;font-weight:900;">🚀 دخول غرفة صاحبك</div>
        <div style="font-size:14px;color:var(--text-muted);">
          معاك كود الغرفة من صاحبك (6 حروف)؟ اكتبه هنا وادخل المنافسة فوراً:
        </div>
        <input class="input code-input" id="inpCode" maxlength="6" placeholder="K7M9P2" value="${escapeHtml(state.urlRoomCode)}" />
        <button class="btn btn-emerald btn-full" id="btnJoinRoom">⚔️ دخول المنافسة الآن</button>
      </div>
    </div>
  `;
}

function renderLobby() {
  const r = state.room;
  const s = r.settings;
  const host = isHost();
  const availCount = getPoolForSource(s.source).length;
  const inviteUrl = `${window.location.origin}${window.location.pathname}?room=${r.code}`;
  const waText = encodeURIComponent(`⚔️ بتحداك في مادة OS Security لايف!\nادخل الغرفة بتاعتي دلوقتي وهنشوف مين هيقفل المادة 🔥\n🔑 الكود: ${r.code}\n👇 الرابط المباشر:\n${inviteUrl}`);

  return `
    <div class="room-code-bar">
      <div>
        <div style="font-size:12.5px;color:#94a3b8;font-weight:700;">كود الغرفة (ابعته لصاحبك أو انسخ الرابط المباشر):</div>
        <div class="room-code-big">${r.code}</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" id="btnCopyLink">📋 نسخ رابط الدعوة</button>
        <a class="btn btn-wa btn-sm" style="text-decoration:none;" target="_blank" rel="noopener" href="https://wa.me/?text=${waText}">💬 إرسال على واتساب</a>
        <button class="btn btn-outline btn-sm" id="btnLeaveRoom">← مغادرة</button>
      </div>
    </div>

    <div class="vs-arena">
      <div class="player-slot joined">
        <div class="slot-avatar">${escapeHtml(r.hostAvatar)}</div>
        <div style="font-size:18px;font-weight:900;">${escapeHtml(r.hostName)} ${host ? "(أنت)" : ""}</div>
        <span class="pill" style="color:#34d399;border-color:#10b981;">👑 مضيف الغرفة • جاهز</span>
      </div>

      <div class="vs-circle">VS</div>

      ${
        r.guestUid
          ? `<div class="player-slot joined">
              <div class="slot-avatar" style="border-color:#f43f5e;">${escapeHtml(r.guestAvatar)}</div>
              <div style="font-size:18px;font-weight:900;">${escapeHtml(r.guestName)} ${isGuest() ? "(أنت)" : ""}</div>
              <span class="pill" style="color:#34d399;border-color:#10b981;">⚡ المنافس • متصل وجاهز!</span>
            </div>`
          : `<div class="player-slot waiting">
              <div class="slot-avatar" style="border-color:var(--amber);"><div class="spinner" style="width:28px;height:28px;border-width:3px;"></div></div>
              <div style="font-size:17px;font-weight:900;color:var(--amber);">في انتظار دخول صاحبك...</div>
              <div style="font-size:12.5px;color:var(--text-muted);">انسخ الرابط أو ابعتهوله واتساب وهيدخل هنا في لحظة!</div>
            </div>`
      }
    </div>

    <div class="card" style="margin-bottom:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <h2 style="font-size:18px;">⚙️ إعدادات المنافسة ${host ? "(تحكمك كمضيف)" : "(يضبطها مضيف الغرفة لايف)"}</h2>
        <span class="pill">الأسئلة المتاحة في الاختيار: ${availCount} سؤال</span>
      </div>

      <div class="grid-settings">
        <div>
          <label style="display:block;font-weight:800;font-size:13px;margin-bottom:5px;">📚 مصدر الأسئلة:</label>
          <select class="input" id="setSource" ${host ? "" : "disabled"} style="font-size:14px;padding:9px 12px;">
            ${SOURCE_OPTIONS.map((o) => `<option value="${o.value}" ${s.source === o.value ? "selected" : ""}>${o.label}</option>`).join("")}
          </select>
        </div>

        <div>
          <label style="display:block;font-weight:800;font-size:13px;margin-bottom:5px;">🔢 عدد أسئلة الجولة:</label>
          <select class="input" id="setCount" ${host ? "" : "disabled"} style="font-size:14px;padding:9px 12px;">
            ${(() => {
              const presets = [5, 10, 15, 20, 30, 50, 75, 100, 150, 200].filter((n) => n < availCount);
              const opts = presets.map((n) => `<option value="${n}" ${s.questionCount === n ? "selected" : ""}>${n} سؤال</option>`);
              opts.push(`<option value="${availCount}" ${s.questionCount === availCount ? "selected" : ""}>🔥 كل الأسئلة المتاحة (${availCount} سؤال)</option>`);
              if (!presets.includes(s.questionCount) && s.questionCount !== availCount) {
                opts.push(`<option value="${s.questionCount}" selected>${s.questionCount} سؤال</option>`);
              }
              return opts.join("");
            })()}
          </select>
        </div>

        <div>
          <label style="display:block;font-weight:800;font-size:13px;margin-bottom:5px;">⏱️ التايمر لكل سؤال:</label>
          <select class="input" id="setTimer" ${host ? "" : "disabled"} style="font-size:14px;padding:9px 12px;">
            <option value="0" ${s.timerSeconds === 0 ? "selected" : ""}>♾️ مفتوح بدون تايمر (Infinity)</option>
            ${[15, 20, 25, 30, 45, 60].map((t) => `<option value="${t}" ${s.timerSeconds === t ? "selected" : ""}>${t} ثانية</option>`).join("")}
          </select>
        </div>

        <div>
          <label style="display:block;font-weight:800;font-size:13px;margin-bottom:5px;">🏆 نظام السكور:</label>
          <select class="input" id="setSpeed" ${host ? "" : "disabled"} style="font-size:14px;padding:9px 12px;">
            <option value="true" ${s.speedBonus ? "selected" : ""}>⚡ نقاط + بونص سرعة (100 + حتى 50 + ستريك)</option>
            <option value="false" ${!s.speedBonus ? "selected" : ""}>🎯 كلاسيك (نقطة واحدة لكل إجابة صح)</option>
          </select>
        </div>
      </div>

      <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <label style="display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:13.5px;cursor:${host ? "pointer" : "default"};">
          <input type="checkbox" id="setEng" ${s.englishOnly ? "checked" : ""} ${host ? "" : "disabled"} />
          🇬🇧 إخفاء الترجمة العربية افتراضياً (وضع اللجنة الإنجليزي)
        </label>

        ${
          host
            ? `<button class="btn btn-emerald" id="btnStartMatch" ${r.guestUid ? "" : "disabled"} style="padding:13px 28px;font-size:16px;">
                ${r.guestUid ? "⚔️ ابدأ المنافسة الآن!" : "⏳ في انتظار دخول صاحبك للبدء..."}
              </button>`
            : `<span class="pill" style="font-size:13.5px;padding:8px 16px;color:var(--amber);border-color:var(--amber);">⏳ مستنيين ${escapeHtml(r.hostName)} يضغط ابدأ!</span>`
        }
      </div>

      <div class="reactions-bar">
        <span style="font-size:12px;color:var(--text-muted);font-weight:700;">ابعت رياكشن سريع:</span>
        ${LOBBY_REACTIONS.map((rx) => `<button class="react-btn send-rx" data-e="${rx.emoji}" data-l="${rx.label}">${rx.emoji} ${rx.label}</button>`).join("")}
      </div>
    </div>
  `;
}

function renderMatch() {
  const r = state.room;
  const qIndex = r.currentIndex;
  const planItem = r.questionPlan[qIndex];
  const q = Q_BY_ID.get(planItem.id);
  const lvl = LEVELS.find((l) => l.id === q.level) || LEVELS[0];
  const ch = CHAPTERS.find((c) => c.id === q.chapter) || CHAPTERS[0];
  const order = planItem.order;
  const displayOptions = order.map((origIdx) => q.options[origIdx]);
  const displayCorrectIdx = order.indexOf(q.answer);

  const isReveal = r.status === "reveal";
  const hostAns = getAnswer(r.matchRound, qIndex, r.hostUid);
  const guestAns = getAnswer(r.matchRound, qIndex, r.guestUid);
  const myAns = isHost() ? hostAns : guestAns;
  const friendAns = isHost() ? guestAns : hostAns;
  const friendName = isHost() ? (r.guestName || "صاحبك") : r.hostName;

  const totals = computeTotals(r.matchRound);
  const showAr = isReveal || !r.settings.englishOnly || state.showArOverride;
  const keys = ["A", "B", "C", "D"];
  const isInfinity = r.settings.timerSeconds === 0;
  const leftSec = isReveal ? 0 : getSecondsLeft();
  const readyCount = (r.hostReadyNext ? 1 : 0) + (r.guestReadyNext ? 1 : 0);
  const iAmReady = isHost() ? r.hostReadyNext : r.guestReadyNext;
  const isLastQ = qIndex + 1 >= r.questionPlan.length;

  return `
    <!-- Live Dual-Player HUD -->
    <div class="match-hud">
      <div class="hud-player">
        <div class="hud-avatar">${escapeHtml(r.hostAvatar)}</div>
        <div>
          <div style="font-weight:900;font-size:15px;">${escapeHtml(r.hostName)} ${isHost() ? "(أنت)" : ""}</div>
          <div class="hud-score">${totals.host.score} ${r.settings.speedBonus ? "نقطة" : "✓"}</div>
          <span class="hud-status ${hostAns ? "answered" : "thinking"}">
            ${hostAns ? "✅ جاوب!" : "⏳ بيفكر..."}
          </span>
        </div>
      </div>

      <div class="timer-center">
        <div class="timer-ring" id="timerRing">${isReveal ? "✓" : isInfinity ? "∞" : leftSec}</div>
        <div style="font-size:12.5px;font-weight:900;color:var(--cyan);">سؤال ${qIndex + 1} / ${r.questionPlan.length}${isInfinity && !isReveal ? " • وقت مفتوح" : ""}</div>
      </div>

      <div class="hud-player right">
        <div class="hud-avatar" style="border-color:#f43f5e;">${escapeHtml(r.guestAvatar)}</div>
        <div>
          <div style="font-weight:900;font-size:15px;">${escapeHtml(r.guestName)} ${isGuest() ? "(أنت)" : ""}</div>
          <div class="hud-score">${totals.guest.score} ${r.settings.speedBonus ? "نقطة" : "✓"}</div>
          <span class="hud-status ${guestAns ? "answered" : "thinking"}">
            ${guestAns ? "✅ جاوب!" : "⏳ بيفكر..."}
          </span>
        </div>
      </div>
    </div>

    <div class="prog-track">
      <div class="prog-fill" id="timerBarFill" style="width:${isReveal ? 0 : isInfinity ? 100 : Math.round((leftSec / r.settings.timerSeconds) * 100)}%;background:${isInfinity ? "linear-gradient(90deg,#10b981,#38bdf8)" : "linear-gradient(90deg,#6366f1,#38bdf8)"};"></div>
    </div>

    ${!isReveal && !myAns && friendAns ? `<div class="friend-hurry">${isInfinity ? `⚡ ${escapeHtml(friendName)} جاوب بالفعل! خُد وقتك واختار إجابتك عشان نكشف الصح سوا!` : `⚡ ${escapeHtml(friendName)} جاوب بالفعل! أسرع اختار إجابتك قبل ما التايمر يخلص!`}</div>` : ""}

    <div class="question-card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">
          <span class="pill" style="background:${lvl.color}22;color:${lvl.color};border-color:${lvl.color}66;">${lvl.badge}</span>
          <span class="pill">الفصل ${ch.id}: ${ch.name}</span>
          <span class="pill" style="background:transparent;color:var(--text-muted);border-color:var(--border);">${q.source}</span>
        </div>
        ${!isReveal && r.settings.englishOnly ? `<button class="icon-btn" id="btnToggleAr">${showAr ? "🙈 إخفاء العربي" : "🇪🇬 ترجمة بالعامية"}</button>` : ""}
      </div>

      <div class="q-en-box">${escapeHtml(q.qEn)}</div>
      ${showAr ? `<div class="q-ar-box">🇪🇬 ${escapeHtml(q.qAr)}</div>` : ""}

      <div class="options-list">
        ${displayOptions.map((optText, idx) => {
          let cls = "option-btn";
          const badges = [];
          if (!isReveal) {
            if (myAns && myAns.choice === idx) cls += " locked-pick";
          } else {
            if (idx === displayCorrectIdx) cls += " reveal-correct";
            else if ((hostAns && hostAns.choice === idx) || (guestAns && guestAns.choice === idx)) cls += " reveal-wrong";

            if (hostAns && hostAns.choice === idx) badges.push(`<span class="pick-badge">${escapeHtml(r.hostAvatar)} ${escapeHtml(r.hostName)}</span>`);
            if (guestAns && guestAns.choice === idx) badges.push(`<span class="pick-badge" style="border-color:#f43f5e;">${escapeHtml(r.guestAvatar)} ${escapeHtml(r.guestName)}</span>`);
          }
          const disabled = isReveal || Boolean(myAns);
          return `
            <button class="${cls}" data-opt="${idx}" ${disabled ? "disabled" : ""}>
              <span class="opt-key">${keys[idx]}</span>
              <span class="opt-text">${escapeHtml(optText)}</span>
              ${badges.length ? `<span class="opt-badges">${badges.join("")}</span>` : ""}
            </button>
          `;
        }).join("")}
      </div>

      ${
        !isReveal && myAns
          ? `<div class="waiting-lock-banner">
              <div class="spinner" style="width:22px;height:22px;border-width:3px;"></div>
              <span>🔒 تم قفل إجابتك (${(myAns.timeTakenMs / 1000).toFixed(1)} ثانية)! مستنيين ${escapeHtml(friendName)} يجاوب عشان نكشف الإجابة الصح سوا...</span>
            </div>`
          : ""
      }

      ${isReveal ? renderRevealPanel(r, q, hostAns, guestAns, readyCount, iAmReady, isLastQ) : ""}
    </div>
  `;
}

function renderRevealPanel(r, q, hostAns, guestAns, readyCount, iAmReady, isLastQ) {
  const hostFaster = hostAns && guestAns && hostAns.isCorrect && guestAns.isCorrect && hostAns.timeTakenMs < guestAns.timeTakenMs;
  const guestFaster = hostAns && guestAns && hostAns.isCorrect && guestAns.isCorrect && guestAns.timeTakenMs < hostAns.timeTakenMs;

  const fmtPlayer = (name, avatar, ans, faster) => {
    const ok = ans && ans.isCorrect;
    const statusText = !ans || ans.choice === -1
      ? "⏱️ انتهى الوقت (+0)"
      : ok
        ? `✅ إجابة صح! +${ans.points} ${r.settings.speedBonus ? "نقطة" : ""} (${(ans.timeTakenMs / 1000).toFixed(1)}ث)`
        : `❌ إجابة غلط (+0) — ${(ans.timeTakenMs / 1000).toFixed(1)}ث`;
    return `
      <div class="reveal-pbox ${ok ? "ok" : "bad"}">
        <div style="display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:14.5px;margin-bottom:3px;">
          <span>${escapeHtml(avatar)} ${escapeHtml(name)}</span>
          ${faster && r.settings.speedBonus ? `<span class="pill" style="background:rgba(245,158,11,0.2);color:var(--amber);border-color:var(--amber);">⚡ الأسرع!</span>` : ""}
        </div>
        <div style="font-size:13.5px;font-weight:800;color:${ok ? "var(--emerald)" : "var(--rose)"};">${statusText}</div>
      </div>
    `;
  };

  return `
    <div class="reveal-panel">
      <div class="reveal-compare">
        ${fmtPlayer(r.hostName, r.hostAvatar, hostAns, hostFaster)}
        ${fmtPlayer(r.guestName, r.guestAvatar, guestAns, guestFaster)}
      </div>

      <div class="explain-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:4px;">
          <strong style="color:var(--cyan);">💡 الشرح السريع:</strong>
          <span class="pill">📘 شريحة ${q.guideSlide} في الدليل المطور</span>
        </div>
        <div>${escapeHtml(q.explanationAr)}</div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div class="reactions-bar" style="margin-top:0;">
          ${REVEAL_REACTIONS.map((rx) => `<button class="react-btn send-rx" data-e="${rx.emoji}" data-l="${rx.label}">${rx.emoji} ${rx.label}</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn ${iAmReady ? "btn-outline" : "btn-emerald"}" id="btnReadyNext" ${iAmReady ? "disabled" : ""}>
            ${iAmReady ? `✅ جاهز (${readyCount}/2) — مستنيين صاحبك...` : isLastQ ? `🏁 جاهز للنتيجة النهائية (${readyCount}/2)` : `✅ جاهز للسؤال الجاي (${readyCount}/2)`}
          </button>
          ${isHost() ? `<button class="btn btn-primary btn-sm" id="btnForceNext" title="انتقال فوري للسؤال التالي">${isLastQ ? "عرض النتيجة الآن ←" : "التالي فوراً ←"}</button>` : ""}
        </div>
      </div>
    </div>
  `;
}

function renderFinished() {
  const r = state.room;
  const t = computeTotals(r.matchRound);
  const totalQ = r.questionPlan.length || 1;
  const hostAvg = t.host.count ? (t.host.totalTime / t.host.count / 1000).toFixed(1) : "—";
  const guestAvg = t.guest.count ? (t.guest.totalTime / t.guest.count / 1000).toFixed(1) : "—";

  let headline = "";
  let hostWins = false;
  let guestWins = false;
  if (t.host.score > t.guest.score) {
    hostWins = true;
    headline = `🏆 ${escapeHtml(r.hostAvatar)} ${escapeHtml(r.hostName)} كسب المنافسة!!`;
  } else if (t.guest.score > t.host.score) {
    guestWins = true;
    headline = `🏆 ${escapeHtml(r.guestAvatar)} ${escapeHtml(r.guestName)} كسب المنافسة!!`;
  } else {
    headline = `🤝 تعادل أسطوري بين ${escapeHtml(r.hostName)} و ${escapeHtml(r.guestName)}!!`;
  }

  return `
    <div class="winner-banner">
      <div style="font-size:48px;line-height:1;margin-bottom:8px;">🏆</div>
      <h1 style="font-size:28px;font-weight:900;margin-bottom:6px;">${headline}</h1>
      <p style="color:#cbd5e1;font-size:15px;margin-bottom:18px;">
        خلصتوا ${totalQ} سؤال من منهج أمن أنظمة التشغيل سوا! شوفوا المقارنة التفصيلية والأسئلة اللي اتغلبتوا فيها تحت 👇
      </p>
      <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
        ${
          isHost()
            ? `<button class="btn btn-amber" id="btnRematch" style="font-size:16px;padding:13px 28px;">🔥 جولة تانية في نفس الغرفة (Rematch)</button>`
            : `<span class="pill" style="padding:10px 18px;font-size:13.5px;color:#fbbf24;border-color:#fbbf24;">⏳ لو ${escapeHtml(r.hostName)} ضغط Rematch هتدخلوا الجولة الجديدة سوا تلقائياً!</span>`
        }
        <button class="btn btn-outline" id="btnLeaveRoom">🏠 خروج للرئيسية</button>
      </div>
    </div>

    <div class="podium-grid">
      <div class="podium-card ${hostWins ? "champ" : ""}">
        <div style="font-size:38px;">${escapeHtml(r.hostAvatar)} ${hostWins ? "👑" : ""}</div>
        <div style="font-size:20px;font-weight:900;margin:4px 0;">${escapeHtml(r.hostName)} ${isHost() ? "(أنت)" : ""}</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:34px;font-weight:900;color:var(--amber);">${t.host.score}</div>
        <div style="font-size:13.5px;color:var(--text-muted);margin-top:6px;">
          ✅ صح: <strong>${t.host.correct}/${totalQ}</strong> (${Math.round((t.host.correct / totalQ) * 100)}%)<br/>
          ⚡ متوسط السرعة: <strong>${hostAvg} ثانية</strong> • 🔥 أطول ستريك: <strong>${t.host.bestStreak}</strong>
        </div>
      </div>

      <div class="podium-card ${guestWins ? "champ" : ""}">
        <div style="font-size:38px;">${escapeHtml(r.guestAvatar)} ${guestWins ? "👑" : ""}</div>
        <div style="font-size:20px;font-weight:900;margin:4px 0;">${escapeHtml(r.guestName)} ${isGuest() ? "(أنت)" : ""}</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:34px;font-weight:900;color:var(--amber);">${t.guest.score}</div>
        <div style="font-size:13.5px;color:var(--text-muted);margin-top:6px;">
          ✅ صح: <strong>${t.guest.correct}/${totalQ}</strong> (${Math.round((t.guest.correct / totalQ) * 100)}%)<br/>
          ⚡ متوسط السرعة: <strong>${guestAvg} ثانية</strong> • 🔥 أطول ستريك: <strong>${t.guest.bestStreak}</strong>
        </div>
      </div>
    </div>

    <h2 style="font-size:19px;font-weight:900;margin-bottom:12px;">📋 مقارنة سؤال بسؤال (مين جاب إيه؟)</h2>
    ${r.questionPlan.map((item, idx) => {
      const q = Q_BY_ID.get(item.id);
      const ha = getAnswer(r.matchRound, idx, r.hostUid);
      const ga = getAnswer(r.matchRound, idx, r.guestUid);
      const fmtPick = (ans) => !ans || ans.choice === -1 ? "⏱️ انتهى الوقت" : `${ans.isCorrect ? "✅" : "❌"} ${escapeHtml(q.options[item.order[ans.choice]])}`;
      return `
        <div class="log-item">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <strong>سؤال ${idx + 1} (${q.source})</strong>
            <span class="pill">📘 شريحة ${q.guideSlide}</span>
          </div>
          <div dir="ltr" style="text-align:left;font-weight:800;font-size:14.5px;margin-bottom:6px;">${escapeHtml(q.qEn)}</div>
          <div style="font-size:13.5px;color:var(--emerald);font-weight:800;margin-bottom:6px;">الإجابة الصح: ${escapeHtml(q.options[q.answer])}</div>
          <div class="reveal-compare" style="margin-bottom:6px;">
            <div style="font-size:12.5px;color:${ha && ha.isCorrect ? "var(--emerald)" : "var(--rose)"};"><strong>${escapeHtml(r.hostName)}:</strong> ${fmtPick(ha)}</div>
            <div style="font-size:12.5px;color:${ga && ga.isCorrect ? "var(--emerald)" : "var(--rose)"};"><strong>${escapeHtml(r.guestName)}:</strong> ${fmtPick(ga)}</div>
          </div>
          <div style="font-size:12.5px;color:var(--text-muted);">${escapeHtml(q.explanationAr)}</div>
        </div>
      `;
    }).join("")}
  `;
}

// ==================== EVENTS & INIT ====================
function on(id, ev, fn) {
  const el = document.getElementById(id);
  if (el) el.addEventListener(ev, fn);
}

function bindEvents() {
  // Landing
  on("inpName", "input", (e) => { state.playerName = e.target.value; });
  document.querySelectorAll(".avatar-opt").forEach((b) => {
    b.addEventListener("click", () => {
      state.playerAvatar = b.dataset.av;
      document.querySelectorAll(".avatar-opt").forEach((x) => x.classList.toggle("selected", x === b));
    });
  });
  on("btnCreateRoom", "click", createRoom);
  on("btnJoinRoom", "click", () => {
    const code = document.getElementById("inpCode")?.value || "";
    joinRoom(code);
  });
  on("inpCode", "keydown", (e) => {
    if (e.key === "Enter") joinRoom(e.target.value);
  });

  // Lobby
  on("btnCopyLink", "click", async () => {
    const inviteUrl = `${window.location.origin}${window.location.pathname}?room=${state.room.code}`;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      showToast("📋 تم نسخ رابط الدعوة! ابعته لصاحبك دلوقتي");
    } catch (_) {
      prompt("انسخ رابط الدعوة ده وابعته لصاحبك:", inviteUrl);
    }
  });
  on("btnLeaveRoom", "click", leaveRoom);
  on("setSource", "change", (e) => updateSettings({ source: e.target.value }));
  on("setCount", "change", (e) => updateSettings({ questionCount: Number(e.target.value) }));
  on("setTimer", "change", (e) => updateSettings({ timerSeconds: Number(e.target.value) }));
  on("setSpeed", "change", (e) => updateSettings({ speedBonus: e.target.value === "true" }));
  on("setEng", "change", (e) => updateSettings({ englishOnly: e.target.checked }));
  on("btnStartMatch", "click", startGame);

  // Match
  on("btnToggleAr", "click", () => { state.showArOverride = !state.showArOverride; render(); });
  document.querySelectorAll(".option-btn").forEach((b) => {
    b.addEventListener("click", () => submitMyAnswer(Number(b.dataset.opt), false));
  });
  on("btnReadyNext", "click", toggleMyReadyNext);
  on("btnForceNext", "click", advanceToNextQuestion);
  on("btnRematch", "click", triggerRematch);

  // Reactions
  document.querySelectorAll(".send-rx").forEach((b) => {
    b.addEventListener("click", () => sendReaction(b.dataset.e, b.dataset.l));
  });
}

// Global Navbar & Keyboard Shortcuts
function updateChrome() {
  document.body.classList.toggle("light-mode", state.lightMode);
  document.getElementById("btnTheme").textContent = state.lightMode ? "🌙" : "☀️";
  document.getElementById("btnSound").textContent = window.SoundFX.isMuted() ? "🔇" : "🔊";
}

on("btnTheme", "click", () => {
  state.lightMode = !state.lightMode;
  localStorage.setItem("os_battle_light", String(state.lightMode));
  updateChrome();
});
on("btnSound", "click", () => {
  window.SoundFX.toggleMute();
  updateChrome();
});
on("btnLogoHome", "click", () => {
  if (state.room && confirm("عايز تخرج من الغرفة الحالية وترجع للرئيسية؟")) leaveRoom();
});

document.addEventListener("keydown", (e) => {
  if (!state.room || ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
  if (state.room.status === "playing" && ["1", "2", "3", "4"].includes(e.key)) {
    submitMyAnswer(Number(e.key) - 1, false);
  } else if (state.room.status === "reveal" && e.key === "Enter") {
    toggleMyReadyNext();
  }
});

// Boot
async function boot() {
  updateChrome();
  try {
    const user = await ensureSignedIn();
    state.uid = user.uid;
    setConnStatus(true, "🟢 متصل بالسيرفر اللحظي");
    render();
  } catch (err) {
    console.error("Auth init error:", err);
    setConnStatus(false, "🔴 تعذر الاتصال");
    document.getElementById("appRoot").innerHTML = `
      <div class="card" style="max-width:560px;margin:40px auto;text-align:center;">
        <div style="font-size:40px;margin-bottom:8px;">⚠️</div>
        <h2>تعذر الاتصال بخدمة اللعب الأونلاين</h2>
        <p style="color:var(--text-muted);margin:10px 0 18px;">تأكد من اتصالك بالإنترنت ثم أعد تحميل الصفحة.</p>
        <button class="btn btn-primary" onclick="location.reload()">↻ إعادة المحاولة</button>
      </div>
    `;
  }
}

boot();
