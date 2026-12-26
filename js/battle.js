// OS Security Live Battle — Real-Time Multiplayer Free-For-All (2–12 Players) & 1v1 Quiz Engine
import {
  db,
  ensureSignedIn,
  doc,
  collection,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp
} from "./firebase-init.js";

const QUESTIONS = window.OS_SEC_QUESTIONS || [];
const CHAPTERS = window.OS_SEC_CHAPTERS || [];
const LEVELS = window.OS_SEC_LEVELS || [];
const Q_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

const MAX_PLAYERS = 12;
const AVATARS = ["🛡️", "⚡", "🦊", "🧠", "🔥", "👾", "👑", "🐉", "🦅", "🦁", "🚀", "🎯"];
const MEDALS = ["🥇", "🥈", "🥉"];

const LOBBY_REACTIONS = [
  { emoji: "👋", label: "يلا بينا!" },
  { emoji: "🔥", label: "جاهزلكم!" },
  { emoji: "😂", label: "هتخسروا!" },
  { emoji: "🧠", label: "مذاكر 100%" }
];
const REVEAL_REACTIONS = [
  { emoji: "🔥", label: "عاش!" },
  { emoji: "😱", label: "يا ساتر!" },
  { emoji: "⚡", label: "أسرع منكم!" },
  { emoji: "😂", label: "لبستوا الفخ!" },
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
  players: [], // array of player docs sorted by joinedAt
  playersByUid: new Map(),
  seenSelfInPlayers: false,
  answersMap: new Map(), // key: `${matchRound}_${qIndex}_${uid}` -> answer doc
  unsubRoom: null,
  unsubPlayers: null,
  unsubAnswers: null,

  timerInterval: null,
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

function getHostPlayer() {
  if (!state.room) return null;
  return state.playersByUid.get(state.room.hostUid) || null;
}

function getMyPlayer() {
  return state.playersByUid.get(state.uid) || null;
}

function getAnswer(matchRound, qIndex, uid) {
  if (!uid) return null;
  return state.answersMap.get(`${matchRound}_${qIndex}_${uid}`) || null;
}

function computeStandings(matchRound) {
  const r = state.room;
  if (!r) return [];
  const planLen = Array.isArray(r.questionPlan) ? r.questionPlan.length : 0;
  const maxIdx = r.status === "playing" ? r.currentIndex : planLen;

  const list = state.players.map((p) => {
    const row = {
      uid: p.uid,
      name: p.name,
      avatar: p.avatar,
      isHost: Boolean(p.isHost),
      score: 0,
      correct: 0,
      totalTime: 0,
      count: 0,
      streak: 0,
      bestStreak: 0,
      rank: 1
    };
    for (let i = 0; i < maxIdx; i++) {
      const a = getAnswer(matchRound, i, p.uid);
      if (!a) continue;
      row.score += a.points;
      row.count++;
      if (a.choice >= 0) row.totalTime += a.timeTakenMs;
      if (a.isCorrect) {
        row.correct++;
        row.streak++;
        if (row.streak > row.bestStreak) row.bestStreak = row.streak;
      } else {
        row.streak = 0;
      }
    }
    return row;
  });

  // Sort by score DESC, correct DESC, totalTime ASC, then host/name
  list.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.correct !== a.correct) return b.correct - a.correct;
    if (a.totalTime !== b.totalTime) return a.totalTime - b.totalTime;
    return a.name.localeCompare(b.name);
  });

  // Assign standard competition rank (shared rank on exact score+correct tie)
  for (let i = 0; i < list.length; i++) {
    if (i > 0 && list[i].score === list[i - 1].score && list[i].correct === list[i - 1].correct) {
      list[i].rank = list[i - 1].rank;
    } else {
      list[i].rank = i + 1;
    }
  }
  return list;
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
    const existing = await getDoc(doc(db, "rooms", code));
    if (existing.exists()) code = generateRoomCode();

    const roomData = {
      code,
      hostUid: state.uid,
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
      lastReaction: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    // 1. Create room doc first so player rule's roomExists(code) passes
    await setDoc(doc(db, "rooms", code), roomData);

    // 2. Register host as player in rooms/{code}/players/{uid}
    await setDoc(doc(db, "rooms", code, "players", state.uid), {
      uid: state.uid,
      name: name.slice(0, 24),
      avatar: state.playerAvatar,
      isHost: true,
      readyRoundKey: "",
      joinedAt: serverTimestamp()
    });

    await calibrateClock(code);
    subscribeToRoom(code);
    updateUrlRoom(code);
    window.SoundFX.click();
    showToast(`✅ تم إنشاء الغرفة ${code}! ابعت الرابط لصاحبك أو الجروب`);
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
    const roomSnap = await getDoc(doc(db, "rooms", code));
    if (!roomSnap.exists()) {
      showToast("❌ مفيش غرفة بالكود ده! اتأكد من الكود من صاحبك");
      if (btn) btn.disabled = false;
      return;
    }
    const r = roomSnap.data();

    // Check current players roster
    const playersSnap = await getDocs(collection(db, "rooms", code, "players"));
    const alreadyIn = playersSnap.docs.some((d) => d.id === state.uid);

    if (alreadyIn) {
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
    if (playersSnap.size >= MAX_PLAYERS) {
      showToast(`🚫 الغرفة ممتلئة بالفعل (وصلت الحد الأقصى ${MAX_PLAYERS} لاعب)!`);
      if (btn) btn.disabled = false;
      return;
    }

    await setDoc(doc(db, "rooms", code, "players", state.uid), {
      uid: state.uid,
      name: name.slice(0, 24),
      avatar: state.playerAvatar,
      isHost: r.hostUid === state.uid,
      readyRoundKey: "",
      joinedAt: serverTimestamp()
    });

    await calibrateClock(code);
    subscribeToRoom(code);
    updateUrlRoom(code);
    window.SoundFX.correct(2);
    const hostDoc = playersSnap.docs.find((d) => d.id === r.hostUid);
    const hostLabel = hostDoc ? hostDoc.data().name : "الغرفة";
    showToast(`🚀 دخلت غرفة ${hostLabel} بنجاح!`);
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

function cleanupListeners() {
  stopTimer();
  if (state.unsubRoom) { state.unsubRoom(); state.unsubRoom = null; }
  if (state.unsubPlayers) { state.unsubPlayers(); state.unsubPlayers = null; }
  if (state.unsubAnswers) { state.unsubAnswers(); state.unsubAnswers = null; }
}

function leaveRoom(skipDelete = false) {
  cleanupListeners();
  const prevRoom = state.room;
  const prevId = state.roomId;

  // Non-host removes their player doc so remaining players never wait on them
  if (!skipDelete && prevRoom && prevId && prevRoom.hostUid !== state.uid) {
    deleteDoc(doc(db, "rooms", prevId, "players", state.uid)).catch(() => {});
  }

  state.roomId = null;
  state.room = null;
  state.players = [];
  state.playersByUid.clear();
  state.seenSelfInPlayers = false;
  state.answersMap.clear();
  state.urlRoomCode = "";
  updateUrlRoom(null);
  render();
}

async function kickPlayer(targetUid) {
  if (!isHost() || !state.roomId || targetUid === state.uid) return;
  const p = state.playersByUid.get(targetUid);
  try {
    await deleteDoc(doc(db, "rooms", state.roomId, "players", targetUid));
    showToast(`🚫 تم إزالة ${p ? p.name : "اللاعب"} من الغرفة`);
  } catch (e) {
    console.error("Kick error:", e);
    showToast("❌ تعذر إزالة اللاعب");
  }
}

function subscribeToRoom(roomId) {
  cleanupListeners();
  state.roomId = roomId;
  state.players = [];
  state.playersByUid.clear();
  state.seenSelfInPlayers = false;
  state.answersMap.clear();
  state.lastReactionIdShown = null;
  state.lastRevealSoundKey = null;
  state.lastFinishCelebratedRound = -1;

  state.unsubRoom = onSnapshot(doc(db, "rooms", roomId), (snap) => {
    if (!snap.exists()) {
      showToast("الغرفة لم تعد موجودة");
      leaveRoom(true);
      return;
    }
    const prevIdx = state.room ? state.room.currentIndex : -1;
    const prevStatus = state.room ? state.room.status : null;
    state.room = snap.data();

    if (state.room.currentIndex !== prevIdx || state.room.status !== prevStatus) {
      state.showArOverride = false;
      state.submittingAnswer = false;
      state.advancingRound = false;
    }

    const rx = state.room.lastReaction;
    if (rx && rx.id && rx.id !== state.lastReactionIdShown) {
      state.lastReactionIdShown = rx.id;
      const sender = state.playersByUid.get(rx.uid);
      const senderName = sender ? sender.name : "لاعب";
      showToast(`${rx.emoji} ${senderName}: ${rx.label}`);
    }

    evaluateRoundTransitions();
    render();
    syncTimerLoop();
  }, (err) => {
    console.error("Room snapshot error:", err);
    showToast("⚠️ انقطع الاتصال بالغرفة مؤقتاً...");
  });

  state.unsubPlayers = onSnapshot(collection(db, "rooms", roomId, "players"), (qs) => {
    const list = [];
    qs.forEach((d) => list.push(d.data()));
    list.sort((a, b) => {
      if (a.isHost !== b.isHost) return a.isHost ? -1 : 1;
      const ta = a.joinedAt ? a.joinedAt.toMillis() : Number.MAX_SAFE_INTEGER;
      const tb = b.joinedAt ? b.joinedAt.toMillis() : Number.MAX_SAFE_INTEGER;
      if (ta !== tb) return ta - tb;
      return a.uid.localeCompare(b.uid);
    });

    state.players = list;
    state.playersByUid = new Map(list.map((p) => [p.uid, p]));

    const hasSelf = state.playersByUid.has(state.uid);
    if (hasSelf) {
      state.seenSelfInPlayers = true;
    } else if (state.seenSelfInPlayers && !isHost()) {
      showToast("🚫 تم إخراجك من الغرفة بواسطة المضيف");
      leaveRoom(true);
      return;
    }

    evaluateRoundTransitions();
    render();
  }, (err) => {
    console.error("Players snapshot error:", err);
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
  if (!isHost() || !state.room || state.players.length < 2) return;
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
  const order = planItem.order;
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
  if (!r || state.players.length === 0) return;

  // 1. ALL active players answered during 'playing' -> Host moves status to 'reveal'
  if (r.status === "playing") {
    const allAnswered = state.players.every((p) => Boolean(getAnswer(r.matchRound, r.currentIndex, p.uid)));
    if (allAnswered && isHost() && !state.advancingRound) {
      state.advancingRound = true;
      updateDoc(doc(db, "rooms", state.roomId), {
        status: "reveal",
        updatedAt: serverTimestamp()
      }).catch((e) => {
        console.error(e);
        state.advancingRound = false;
      });
    }
  }

  // 2. Play sound ONCE when entering reveal + auto-advance when ALL players click Ready
  if (r.status === "reveal") {
    const rKey = `${r.matchRound}_${r.currentIndex}`;
    if (state.lastRevealSoundKey !== rKey) {
      state.lastRevealSoundKey = rKey;
      const myAns = getAnswer(r.matchRound, r.currentIndex, state.uid);
      if (myAns && myAns.isCorrect) window.SoundFX.correct(3);
      else window.SoundFX.wrong();
    }

    const allReady = state.players.every((p) => p.readyRoundKey === rKey);
    if (allReady && isHost() && !state.advancingRound) {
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

async function forceRevealNow() {
  const r = state.room;
  if (!isHost() || !r || r.status !== "playing" || state.advancingRound) return;
  state.advancingRound = true;
  try {
    await updateDoc(doc(db, "rooms", state.roomId), {
      status: "reveal",
      updatedAt: serverTimestamp()
    });
  } catch (e) {
    console.error(e);
    state.advancingRound = false;
  }
}

async function toggleMyReadyNext() {
  const r = state.room;
  if (!r || r.status !== "reveal") return;
  const rKey = `${r.matchRound}_${r.currentIndex}`;
  const me = getMyPlayer();
  if (me && me.readyRoundKey === rKey) return;
  try {
    await updateDoc(doc(db, "rooms", state.roomId, "players", state.uid), {
      readyRoundKey: rKey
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
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(doc(db, "rooms", state.roomId), {
        status: "playing",
        currentIndex: r.currentIndex + 1,
        roundStartedAt: serverTimestamp(),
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
  if (total === 0) return null; // Infinity timer
  if (!r.roundStartedAt) return total;
  const elapsedSec = (nowServerMs() - r.roundStartedAt.toMillis()) / 1000;
  return Math.max(0, Math.ceil(total - elapsedSec));
}

function syncTimerLoop() {
  stopTimer();
  const r = state.room;
  if (!r || r.status !== "playing") return;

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
      // Host fallback: if 2.5s passed after timer 0 and someone disconnected, force reveal
      const startedMs = state.room.roundStartedAt ? state.room.roundStartedAt.toMillis() : nowServerMs();
      if (isHost() && nowServerMs() - startedMs > (total + 2.5) * 1000 && !state.advancingRound) {
        state.advancingRound = true;
        updateDoc(doc(db, "rooms", state.roomId), {
          status: "reveal",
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
      <div class="pill" style="margin-bottom:10px;">⚔️ مسابقة أونلاين لحظية — Free-For-All حتى ${MAX_PLAYERS} لاعب أو 1v1!</div>
      <h1>تحدّى صحابك في <span class="en">OS Security</span> لايف! 🔥</h1>
      <p>
        اعمل غرفة في ثانية، ابعت الرابط لصاحبك أو على <strong>جروب واتساب كله</strong> (من 2 لحد ${MAX_PLAYERS} لاعب Free-For-All!) — نفس السؤال ونفس الترتيب في نفس اللحظة، والإجابة الصح مبتظهرش غير لما <strong>كلكم تجاوبوا</strong>، وفي الآخر منصة تتويج 🥇🥈🥉 نشوف مين ملك المادة! 🏆
      </p>
    </div>

    ${hasInvite ? `<div class="invite-alert">🎉 صاحبك بعتلك دعوة للغرفة <span class="en" style="font-size:18px;letter-spacing:3px;">${state.urlRoomCode}</span>! اكتب اسمك تحت واضغط «دخول المنافسة» فوراً 🚀</div>` : ""}

    <div class="card" style="margin-bottom:18px;">
      <div style="font-size:16px;font-weight:900;margin-bottom:10px;text-align:center;">👤 عرّف بنفسك الأول (اسمك ورمزك في المنافسة)</div>
      <div style="max-width:480px;margin:0 auto;">
        <input class="input" id="inpName" maxlength="24" placeholder="اكتب اسمك هنا (مثلاً: عمرو أو أحمد)..." value="${escapeHtml(state.playerName)}" style="text-align:center;" />
        <div class="avatar-picker">
          ${AVATARS.map((av) => `<button type="button" class="avatar-opt ${state.playerAvatar === av ? "selected" : ""}" data-av="${av}">${av}</button>`).join("")}
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card" style="border-top:4px solid var(--primary);display:flex;flex-direction:column;gap:12px;${hasInvite ? "opacity:0.8;" : ""}">
        <div style="font-size:20px;font-weight:900;">🏆 إنشاء غرفة جديدة (1v1 أو Free-For-All)</div>
        <div style="font-size:14px;color:var(--text-muted);flex:1;">
          إنت اللي هتختار الأسئلة (271 سؤال: المنهج كله / Trainer v7 / بنك الـ 50 / Part 1 أو 2) والعدد لحد الكل والتايمر (أو مفتوح ♾️)، وهتاخد رابط واحد تبعته لصاحبك أو الجروب كله!
        </div>
        <button class="btn btn-primary btn-full" id="btnCreateRoom">✨ أنشئ غرفة وخد الرابط</button>
      </div>

      <div class="card" style="border-top:4px solid var(--emerald);display:flex;flex-direction:column;gap:12px;${hasInvite ? "border-color:#10b981;box-shadow:0 0 28px rgba(16,185,129,0.22);" : ""}">
        <div style="font-size:20px;font-weight:900;">🚀 دخول غرفة صحابك</div>
        <div style="font-size:14px;color:var(--text-muted);">
          معاك كود الغرفة (6 حروف)؟ اكتبه هنا وادخل ساحة المنافسة فوراً مع باقي اللاعبين:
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
  const players = state.players;
  const hostPlayer = getHostPlayer();
  const availCount = getPoolForSource(s.source).length;
  const inviteUrl = `${window.location.origin}${window.location.pathname}?room=${r.code}`;
  const waText = encodeURIComponent(`⚔️ تحدي OS Security Free-For-All لايف!\nادخلوا الغرفة دلوقتي (لحد ${MAX_PLAYERS} لاعب في نفس الوقت) ونشوف مين الأول 🔥🏆\n🔑 الكود: ${r.code}\n👇 الرابط المباشر:\n${inviteUrl}`);
  const canStart = players.length >= 2;
  const modeLabel = players.length <= 2 ? "1v1 أو Free-For-All" : `Free-For-All (${players.length} لاعبين)`;

  return `
    <div class="room-code-bar">
      <div>
        <div style="font-size:12.5px;color:#94a3b8;font-weight:700;">كود الغرفة (ابعت الرابط لصاحبك أو لجروب واتساب — يدخل لحد ${MAX_PLAYERS} لاعب!):</div>
        <div class="room-code-big">${r.code}</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" id="btnCopyLink">📋 نسخ رابط الدعوة</button>
        <a class="btn btn-wa btn-sm" style="text-decoration:none;" target="_blank" rel="noopener" href="https://wa.me/?text=${waText}">💬 إرسال على واتساب</a>
        <button class="btn btn-outline btn-sm" id="btnLeaveRoom">← مغادرة</button>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
      <h2 style="font-size:18px;font-weight:900;">👥 اللاعبين في الساحة (${players.length} / ${MAX_PLAYERS})</h2>
      <span class="pill" style="color:#34d399;border-color:#10b981;">⚔️ الوضع: ${modeLabel}</span>
    </div>

    <div class="players-grid">
      ${players.map((p) => {
        const isMe = p.uid === state.uid;
        return `
          <div class="player-slot joined ${isMe ? "is-me" : ""}">
            ${host && !p.isHost ? `<button class="kick-btn kick-player" data-uid="${escapeHtml(p.uid)}" title="إزالة اللاعب من الغرفة">✕</button>` : ""}
            <div class="slot-avatar" style="border-color:${p.isHost ? "#fbbf24" : isMe ? "#38bdf8" : "#10b981"};">${escapeHtml(p.avatar)}</div>
            <div style="font-size:16px;font-weight:900;">${escapeHtml(p.name)} ${isMe ? "(أنت)" : ""}</div>
            <span class="pill" style="font-size:11.5px;color:${p.isHost ? "#fbbf24" : "#34d399"};border-color:${p.isHost ? "#fbbf24" : "#10b981"};">
              ${p.isHost ? "👑 مضيف الغرفة" : "⚡ جاهز للتحدي"}
            </span>
          </div>
        `;
      }).join("")}

      ${players.length < MAX_PLAYERS ? `
        <div class="player-slot waiting">
          <div class="slot-avatar" style="border-color:var(--amber);"><div class="spinner" style="width:26px;height:26px;border-width:3px;"></div></div>
          <div style="font-size:15px;font-weight:900;color:var(--amber);">${players.length < 2 ? "في انتظار دخول صحابك..." : "مكان فاضي للاعب إضافي"}</div>
          <div style="font-size:12px;color:var(--text-muted);">أي حد يفتح الرابط هينضم هنا فوراً!</div>
        </div>
      ` : ""}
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
            ? `<button class="btn btn-emerald" id="btnStartMatch" ${canStart ? "" : "disabled"} style="padding:13px 28px;font-size:16px;">
                ${canStart ? `⚔️ ابدأ المنافسة الآن! (${players.length} لاعبين)` : "⏳ في انتظار دخول لاعب واحد على الأقل..."}
              </button>`
            : `<span class="pill" style="font-size:13.5px;padding:8px 16px;color:var(--amber);border-color:var(--amber);">⏳ مستنيين ${escapeHtml(hostPlayer ? hostPlayer.name : "المضيف")} يضغط ابدأ!</span>`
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
  const rKey = `${r.matchRound}_${qIndex}`;
  const standings = computeStandings(r.matchRound);
  const myAns = getAnswer(r.matchRound, qIndex, state.uid);
  const answeredCount = state.players.filter((p) => Boolean(getAnswer(r.matchRound, qIndex, p.uid))).length;
  const othersAnsweredCount = state.players.filter((p) => p.uid !== state.uid && Boolean(getAnswer(r.matchRound, qIndex, p.uid))).length;
  const readyCount = state.players.filter((p) => p.readyRoundKey === rKey).length;
  const me = getMyPlayer();
  const iAmReady = Boolean(me && me.readyRoundKey === rKey);
  const isLastQ = qIndex + 1 >= r.questionPlan.length;

  const showAr = isReveal || !r.settings.englishOnly || state.showArOverride;
  const keys = ["A", "B", "C", "D"];
  const isInfinity = r.settings.timerSeconds === 0;
  const leftSec = isReveal ? 0 : getSecondsLeft();
  const host = isHost();

  return `
    <!-- Live Free-For-All HUD & Sorted Leaderboard -->
    <div class="ffa-hud">
      <div class="ffa-hud-top">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <div class="timer-ring" id="timerRing" style="margin:0;width:58px;height:58px;font-size:21px;">${isReveal ? "✓" : isInfinity ? "∞" : leftSec}</div>
          <div>
            <div style="font-size:15px;font-weight:900;color:var(--cyan);">سؤال ${qIndex + 1} / ${r.questionPlan.length}${isInfinity && !isReveal ? " • وقت مفتوح" : ""}</div>
            <div style="font-size:12.5px;color:var(--text-muted);font-weight:700;">👥 ${state.players.length} لاعبين في الساحة</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="pill" style="color:${answeredCount === state.players.length ? "#34d399" : "var(--amber)"};border-color:${answeredCount === state.players.length ? "#10b981" : "var(--amber)"};">
            ✅ جاوبوا: ${answeredCount} / ${state.players.length}
          </span>
          <button class="icon-btn" id="btnLeaveRoom" title="مغادرة الغرفة">← خروج</button>
        </div>
      </div>

      <div class="ffa-board">
        ${standings.map((row) => {
          const ans = getAnswer(r.matchRound, qIndex, row.uid);
          const isMe = row.uid === state.uid;
          const medal = row.rank <= 3 && row.score > 0 ? MEDALS[row.rank - 1] : `#${row.rank}`;
          const rankCls = row.rank <= 3 && row.score > 0 ? `rank-${row.rank}` : "";
          return `
            <div class="ffa-chip ${isMe ? "is-me" : ""} ${rankCls}">
              <span class="ffa-rank">${medal}</span>
              <span class="ffa-avatar">${escapeHtml(row.avatar)}</span>
              <div class="ffa-info">
                <div class="ffa-name">${escapeHtml(row.name)} ${isMe ? "(أنت)" : ""}</div>
                <div class="ffa-meta">
                  <span class="ffa-score">${row.score} ${r.settings.speedBonus ? "ن" : "✓"}</span>
                  <span class="ffa-dot ${ans ? "done" : "wait"}">${ans ? "✅ جاوب" : "⏳"}</span>
                </div>
              </div>
              ${host && !row.isHost ? `<button class="kick-btn kick-player" style="position:static;width:22px;height:22px;font-size:10px;flex-shrink:0;" data-uid="${escapeHtml(row.uid)}" title="إزالة لاعب غير متصل">✕</button>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div class="prog-track">
      <div class="prog-fill" id="timerBarFill" style="width:${isReveal ? 0 : isInfinity ? 100 : Math.round((leftSec / r.settings.timerSeconds) * 100)}%;background:${isInfinity ? "linear-gradient(90deg,#10b981,#38bdf8)" : "linear-gradient(90deg,#6366f1,#38bdf8)"};"></div>
    </div>

    ${!isReveal && !myAns && othersAnsweredCount > 0 ? `
      <div class="friend-hurry">
        ${isInfinity
          ? `⚡ ${othersAnsweredCount} من صحابك جاوبوا بالفعل! خُد وقتك واختار إجابتك عشان نكشف الصح سوا!`
          : `⚡ ${othersAnsweredCount} من صحابك جاوبوا بالفعل! أسرع اختار إجابتك قبل ما التايمر يخلص!`}
      </div>
    ` : ""}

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
            const pickers = state.players.filter((p) => {
              const a = getAnswer(r.matchRound, qIndex, p.uid);
              return a && a.choice === idx;
            });
            if (idx === displayCorrectIdx) cls += " reveal-correct";
            else if (pickers.length > 0) cls += " reveal-wrong";

            for (const p of pickers) {
              const borderCol = p.uid === state.uid ? "#38bdf8" : p.isHost ? "#fbbf24" : "#f43f5e";
              badges.push(`<span class="pick-badge" style="border-color:${borderCol};">${escapeHtml(p.avatar)} ${escapeHtml(p.name)}</span>`);
            }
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
          ? `<div class="waiting-lock-banner" style="flex-wrap:wrap;">
              <div class="spinner" style="width:22px;height:22px;border-width:3px;"></div>
              <span>🔒 تم قفل إجابتك (${(myAns.timeTakenMs / 1000).toFixed(1)} ثانية)! مستنيين باقي اللاعبين (${answeredCount} / ${state.players.length} جاوبوا)...</span>
              ${host ? `<button class="btn btn-outline btn-sm" id="btnForceReveal" style="margin-right:auto;">🔓 كشف الإجابة الآن</button>` : ""}
            </div>`
          : ""
      }

      ${isReveal ? renderRevealPanel(r, q, qIndex, readyCount, iAmReady, isLastQ) : ""}
    </div>
  `;
}

function renderRevealPanel(r, q, qIndex, readyCount, iAmReady, isLastQ) {
  // Build sorted round results: correct fastest first, then wrong/timeout
  const rows = state.players.map((p) => ({
    p,
    ans: getAnswer(r.matchRound, qIndex, p.uid)
  }));

  rows.sort((a, b) => {
    const aOk = Boolean(a.ans && a.ans.isCorrect);
    const bOk = Boolean(b.ans && b.ans.isCorrect);
    if (aOk !== bOk) return aOk ? -1 : 1;
    const at = a.ans ? a.ans.timeTakenMs : 99999999;
    const bt = b.ans ? b.ans.timeTakenMs : 99999999;
    return at - bt;
  });

  const fastestCorrectUid = rows.find((x) => x.ans && x.ans.isCorrect)?.p.uid || null;

  return `
    <div class="reveal-panel">
      <div class="reveal-grid">
        ${rows.map(({ p, ans }) => {
          const ok = Boolean(ans && ans.isCorrect);
          const isFastest = ok && p.uid === fastestCorrectUid && rows.filter((x) => x.ans && x.ans.isCorrect).length >= 2;
          const statusText = !ans || ans.choice === -1
            ? "⏱️ لم يُجب (+0)"
            : ok
              ? `✅ صح! +${ans.points} ${r.settings.speedBonus ? "نقطة" : ""} (${(ans.timeTakenMs / 1000).toFixed(1)}ث)`
              : `❌ غلط (+0) — ${(ans.timeTakenMs / 1000).toFixed(1)}ث`;
          return `
            <div class="reveal-pbox ${ok ? "ok" : "bad"}">
              <div style="display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:14px;margin-bottom:3px;gap:6px;">
                <span>${escapeHtml(p.avatar)} ${escapeHtml(p.name)} ${p.uid === state.uid ? "(أنت)" : ""}</span>
                ${isFastest && r.settings.speedBonus ? `<span class="pill" style="background:rgba(245,158,11,0.2);color:var(--amber);border-color:var(--amber);font-size:11px;">⚡ الأسرع!</span>` : ""}
              </div>
              <div style="font-size:13px;font-weight:800;color:${ok ? "var(--emerald)" : "var(--rose)"};">${statusText}</div>
            </div>
          `;
        }).join("")}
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
            ${iAmReady
              ? `✅ جاهز (${readyCount}/${state.players.length}) — مستنيين الباقي...`
              : isLastQ
                ? `🏁 جاهز للنتيجة النهائية (${readyCount}/${state.players.length})`
                : `✅ جاهز للسؤال الجاي (${readyCount}/${state.players.length})`}
          </button>
          ${isHost() ? `<button class="btn btn-primary btn-sm" id="btnForceNext" title="انتقال فوري للسؤال التالي">${isLastQ ? "عرض النتيجة الآن ←" : "التالي فوراً ←"}</button>` : ""}
        </div>
      </div>
    </div>
  `;
}

function renderFinished() {
  const r = state.room;
  const standings = computeStandings(r.matchRound);
  const totalQ = r.questionPlan.length || 1;
  const hostPlayer = getHostPlayer();

  const winners = standings.filter((x) => x.rank === 1);
  let headline = "";
  if (winners.length === 1) {
    headline = `🏆 ${escapeHtml(winners[0].avatar)} ${escapeHtml(winners[0].name)} بطل المنافسة!!`;
  } else if (winners.length > 1) {
    headline = `🤝 تعادل أسطوري على المركز الأول بين ${winners.map((w) => escapeHtml(w.name)).join(" و ")}!!`;
  } else {
    headline = "🏁 انتهت المنافسة!";
  }

  const top3 = standings.slice(0, 3);
  const rest = standings.slice(3);

  return `
    <div class="winner-banner">
      <div style="font-size:48px;line-height:1;margin-bottom:8px;">🏆</div>
      <h1 style="font-size:28px;font-weight:900;margin-bottom:6px;">${headline}</h1>
      <p style="color:#cbd5e1;font-size:15px;margin-bottom:18px;">
        خلصتوا ${totalQ} سؤال بمشاركة ${standings.length} لاعبين! شوفوا منصة التتويج والترتيب الكامل ومقارنة الأسئلة تحت 👇
      </p>
      <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
        ${
          isHost()
            ? `<button class="btn btn-amber" id="btnRematch" style="font-size:16px;padding:13px 28px;">🔥 جولة تانية مع نفس الشلة (Rematch)</button>`
            : `<span class="pill" style="padding:10px 18px;font-size:13.5px;color:#fbbf24;border-color:#fbbf24;">⏳ لو ${escapeHtml(hostPlayer ? hostPlayer.name : "المضيف")} ضغط Rematch هتدخلوا الجولة الجديدة سوا تلقائياً!</span>`
        }
        <button class="btn btn-outline" id="btnLeaveRoom">🏠 خروج للرئيسية</button>
      </div>
    </div>

    <!-- Top 3 Podium -->
    <div class="podium-stage">
      ${top3.map((row) => {
        const avgSec = row.count ? (row.totalTime / row.count / 1000).toFixed(1) : "—";
        const cls = row.rank === 1 ? "champ" : row.rank === 2 ? "silver" : "bronze";
        const medal = MEDALS[Math.min(row.rank - 1, 2)];
        return `
          <div class="podium-card ${cls}">
            <div style="font-size:38px;">${medal} ${escapeHtml(row.avatar)}</div>
            <div style="font-size:19px;font-weight:900;margin:4px 0;">${escapeHtml(row.name)} ${row.uid === state.uid ? "(أنت)" : ""}</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:32px;font-weight:900;color:var(--amber);">${row.score}</div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:6px;">
              ✅ صح: <strong>${row.correct}/${totalQ}</strong> (${Math.round((row.correct / totalQ) * 100)}%)<br/>
              ⚡ متوسط السرعة: <strong>${avgSec}ث</strong> • 🔥 ستريك: <strong>${row.bestStreak}</strong>
            </div>
          </div>
        `;
      }).join("")}
    </div>

    ${rest.length ? `
      <h3 style="font-size:16px;font-weight:900;margin-bottom:10px;">📊 باقي الترتيب</h3>
      <div class="standings-list">
        ${rest.map((row) => {
          const avgSec = row.count ? (row.totalTime / row.count / 1000).toFixed(1) : "—";
          return `
            <div class="standing-row ${row.uid === state.uid ? "is-me" : ""}">
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="pill" style="font-family:'JetBrains Mono',monospace;">#${row.rank}</span>
                <span style="font-size:22px;">${escapeHtml(row.avatar)}</span>
                <strong style="font-size:15px;">${escapeHtml(row.name)} ${row.uid === state.uid ? "(أنت)" : ""}</strong>
              </div>
              <div style="display:flex;align-items:center;gap:14px;font-size:13.5px;flex-wrap:wrap;">
                <span>✅ ${row.correct}/${totalQ} (${Math.round((row.correct / totalQ) * 100)}%)</span>
                <span>⚡ ${avgSec}ث</span>
                <strong style="font-family:'JetBrains Mono',monospace;font-size:17px;color:var(--amber);">${row.score}</strong>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    ` : ""}

    <h2 style="font-size:19px;font-weight:900;margin-bottom:12px;">📋 مراجعة سؤال بسؤال (كل اللاعبين)</h2>
    ${r.questionPlan.map((item, idx) => {
      const q = Q_BY_ID.get(item.id);
      return `
        <div class="log-item">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <strong>سؤال ${idx + 1} (${q.source})</strong>
            <span class="pill">📘 شريحة ${q.guideSlide}</span>
          </div>
          <div dir="ltr" style="text-align:left;font-weight:800;font-size:14.5px;margin-bottom:6px;">${escapeHtml(q.qEn)}</div>
          <div style="font-size:13.5px;color:var(--emerald);font-weight:800;margin-bottom:8px;">الإجابة الصح: ${escapeHtml(q.options[q.answer])}</div>
          <div class="log-picks">
            ${standings.map((row) => {
              const a = getAnswer(r.matchRound, idx, row.uid);
              const ok = Boolean(a && a.isCorrect);
              const label = !a || a.choice === -1
                ? "⏱️ لم يُجب"
                : `${ok ? "✅" : "❌"} (${(a.timeTakenMs / 1000).toFixed(1)}ث)`;
              return `<span class="log-pick-chip ${ok ? "ok" : "bad"}">${escapeHtml(row.avatar)} ${escapeHtml(row.name)}: ${label}</span>`;
            }).join("")}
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
      showToast("📋 تم نسخ رابط الدعوة! ابعته لصاحبك أو الجروب دلوقتي");
    } catch (_) {
      prompt("انسخ رابط الدعوة ده وابعته لصحابك:", inviteUrl);
    }
  });
  on("btnLeaveRoom", "click", () => leaveRoom(false));
  on("setSource", "change", (e) => updateSettings({ source: e.target.value }));
  on("setCount", "change", (e) => updateSettings({ questionCount: Number(e.target.value) }));
  on("setTimer", "change", (e) => updateSettings({ timerSeconds: Number(e.target.value) }));
  on("setSpeed", "change", (e) => updateSettings({ speedBonus: e.target.value === "true" }));
  on("setEng", "change", (e) => updateSettings({ englishOnly: e.target.checked }));
  on("btnStartMatch", "click", startGame);

  document.querySelectorAll(".kick-player").forEach((b) => {
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      kickPlayer(b.dataset.uid);
    });
  });

  // Match
  on("btnToggleAr", "click", () => { state.showArOverride = !state.showArOverride; render(); });
  document.querySelectorAll(".option-btn").forEach((b) => {
    b.addEventListener("click", () => submitMyAnswer(Number(b.dataset.opt), false));
  });
  on("btnForceReveal", "click", forceRevealNow);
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
  if (state.room && confirm("عايز تخرج من الغرفة الحالية وترجع للرئيسية؟")) leaveRoom(false);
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
        <div style="font-size:44px;margin-bottom:8px;">⚠️</div>
        <h2 style="margin-bottom:8px;">تعذر الاتصال بالسيرفر الأونلاين</h2>
        <p style="color:var(--text-muted);font-size:14px;margin-bottom:16px;">تأكد إن جهازك متصل بالإنترنت ثم أعد تحميل الصفحة.</p>
        <button class="btn btn-primary" onclick="location.reload()">↻ إعادة المحاولة</button>
      </div>
    `;
  }
}

boot();
