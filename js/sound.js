// Zero-dependency Web Audio API sound effects + confetti celebration
window.SoundFX = (function () {
  let ctx = null;
  let muted = localStorage.getItem("os_sec_muted") === "true";

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function playTone(freq, duration, type = "sine", vol = 0.1, delay = 0) {
    if (muted) return;
    try {
      const c = getCtx();
      if (!c) return;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime + delay);
      gain.gain.setValueAtTime(0.0001, c.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(vol, c.currentTime + delay + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(c.currentTime + delay);
      osc.stop(c.currentTime + delay + duration + 0.02);
    } catch (_) {}
  }

  return {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      localStorage.setItem("os_sec_muted", String(muted));
      return muted;
    },
    correct: (combo = 1) => {
      const boost = Math.min(combo, 6) * 28;
      playTone(523 + boost, 0.12, "triangle", 0.12, 0);
      playTone(659 + boost, 0.16, "triangle", 0.12, 0.08);
    },
    wrong: () => {
      playTone(220, 0.18, "sawtooth", 0.08, 0);
      playTone(175, 0.24, "sawtooth", 0.08, 0.11);
    },
    fanfare: () => {
      [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.22, "triangle", 0.12, i * 0.09));
    },
    click: () => playTone(440, 0.04, "sine", 0.04, 0),
    confetti: () => {
      const canvas = document.getElementById("confettiCanvas");
      if (!canvas) return;
      const c2 = canvas.getContext("2d");
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const colors = ["#38bdf8", "#10b981", "#f59e0b", "#6366f1", "#f43f5e", "#a855f7"];
      const pieces = Array.from({ length: 110 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        r: 4 + Math.random() * 6,
        dx: (Math.random() - 0.5) * 5,
        dy: 3 + Math.random() * 5,
        rot: Math.random() * 360,
        drot: (Math.random() - 0.5) * 12,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
      let frames = 0;
      function tick() {
        c2.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach((p) => {
          p.x += p.dx;
          p.y += p.dy;
          p.rot += p.drot;
          c2.save();
          c2.translate(p.x, p.y);
          c2.rotate((p.rot * Math.PI) / 180);
          c2.fillStyle = p.color;
          c2.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
          c2.restore();
        });
        frames++;
        if (frames < 130) requestAnimationFrame(tick);
        else c2.clearRect(0, 0, canvas.width, canvas.height);
      }
      requestAnimationFrame(tick);
    }
  };
})();
