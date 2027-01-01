/* =============================================================
   EASY PERSONALIZATION CONFIG
   Edit any text below (or pass ?to=Name&from=YourName in the URL)
   ============================================================= */
const params = new URLSearchParams(window.location.search);
const recipientParam = params.get("to")?.trim();
const senderParam = params.get("from")?.trim();

const CONFIG = {
  recipientName: recipientParam || "Metrin",
  senderSignoff: senderParam ? `— ${senderParam}` : "— Always cheering for you",
  heroLead:
    "Today is an excuse to pause, eat something ridiculously good, and hear it out loud: the world is genuinely warmer and funnier with you in it.",
  letterParagraphs: [
    "Happy birthday! I wanted to make you a small corner of the internet that's entirely yours — no group-chat chaos, no rushing past it, just a moment to celebrate you properly.",
    "You have a rare way of making ordinary days feel lighter. Whether it's a random laugh, an honest talk, or just knowing you're in my corner, having you as a close friend is something I never take for granted.",
    "I hope this next year brings you slow mornings when you need them, bold wins when you chase them, unexpected trips, good music, and at least a dozen days you wish you could replay.",
    "Thank you for being exactly who you are. Now go spoil yourself — doctor's orders (okay, friend's orders)."
  ],
  appreciationCards: [
    {
      title: "Easy energy",
      heading: "You make any room feel relaxed",
      body: "Even quick catch-ups with you somehow reset the whole week. Zero awkwardness, just easy company.",
      artBg: "#f9e8d2",
      tapeColor: "rgba(240, 168, 48, 0.45)",
      tapeRot: "-4deg",
      tilt: "-2.2deg",
      art: `<svg viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="96" rx="48" ry="9" fill="#e6cfa9"/>
        <rect x="30" y="48" width="38" height="44" rx="10" fill="#fffdf8" stroke="#241a15" stroke-width="2.5"/>
        <path d="M68 58h8a8 8 0 0 1 0 16h-8" stroke="#241a15" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M32 62h34" stroke="#e25d44" stroke-width="6"/>
        <rect x="74" y="54" width="34" height="38" rx="9" fill="#fffdf8" stroke="#241a15" stroke-width="2.5"/>
        <path d="M108 62h6a7 7 0 0 1 0 14h-6" stroke="#241a15" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M76 68h30" stroke="#4d7c66" stroke-width="5"/>
        <path d="M44 38c0-6 6-7 6-14M55 40c0-5 5-7 5-12M90 44c0-5 5-6 5-12" stroke="#c99368" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`
    },
    {
      title: "Real talk",
      heading: "You actually show up & listen",
      body: "Not just for the highlight reels, but for the messy, overthought, late-night chapters too.",
      artBg: "#e6e3f0",
      tapeColor: "rgba(217, 130, 146, 0.42)",
      tapeRot: "3deg",
      tilt: "1.8deg",
      art: `<svg viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="70" cy="60" r="44" fill="#2b2136"/>
        <path d="M76 34a26 26 0 1 0 22 39 21 21 0 1 1-22-39z" fill="#f7d996"/>
        <path d="M44 46l2.2 5.4L51.5 53l-5.3 1.8L44 60l-2.2-5.2L36.5 53l5.3-1.6z" fill="#fff8ee"/>
        <circle cx="96" cy="40" r="2.5" fill="#fff8ee"/>
        <circle cx="52" cy="82" r="2" fill="#f0a830"/>
        <circle cx="88" cy="86" r="2.2" fill="#d98292"/>
      </svg>`
    },
    {
      title: "Best laughs",
      heading: "Your sense of humor is unmatched",
      body: "Still one of the fastest ways to make me laugh until I can't finish a sentence.",
      artBg: "#fbe1d8",
      tapeColor: "rgba(77, 124, 102, 0.36)",
      tapeRot: "-2deg",
      tilt: "-1.5deg",
      art: `<svg viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="70" cy="60" r="28" fill="#f0a830"/>
        <g stroke="#e25d44" stroke-width="3.5" stroke-linecap="round">
          <line x1="70" y1="14" x2="70" y2="24"/>
          <line x1="70" y1="96" x2="70" y2="106"/>
          <line x1="24" y1="60" x2="34" y2="60"/>
          <line x1="106" y1="60" x2="116" y2="60"/>
          <line x1="37" y1="27" x2="44" y2="34"/>
          <line x1="96" y1="86" x2="103" y2="93"/>
          <line x1="103" y1="27" x2="96" y2="34"/>
          <line x1="44" y1="86" x2="37" y2="93"/>
        </g>
        <path d="M59 56c2-3 5-3 7 0M74 56c2-3 5-3 7 0" stroke="#241a15" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M57 67c4 7 22 7 26 0" stroke="#241a15" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      title: "Good taste",
      heading: "You bring great energy & picks",
      body: "Whether it's music, plans, or spontaneous ideas, somehow your instincts almost always hit.",
      artBg: "#e0ece4",
      tapeColor: "rgba(226, 93, 68, 0.36)",
      tapeRot: "4deg",
      tilt: "2.3deg",
      art: `<svg viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="62" r="38" fill="#241a15"/>
        <circle cx="64" cy="62" r="29" stroke="#3c2f29" stroke-width="2"/>
        <circle cx="64" cy="62" r="21" stroke="#3c2f29" stroke-width="2"/>
        <circle cx="64" cy="62" r="13" fill="#e25d44"/>
        <circle cx="64" cy="62" r="4" fill="#fff8ee"/>
        <path d="M104 34v32" stroke="#4d7c66" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M104 34l14-4v28" stroke="#4d7c66" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="99" cy="67" r="6" fill="#4d7c66"/>
        <circle cx="113" cy="59" r="6" fill="#4d7c66"/>
      </svg>`
    },
    {
      title: "Bright future",
      heading: "You deserve really big wins",
      body: "Watching you step into what's next is genuinely exciting. Keep betting on yourself this year.",
      artBg: "#f9eed8",
      tapeColor: "rgba(240, 168, 48, 0.48)",
      tapeRot: "-3deg",
      tilt: "-1.9deg",
      art: `<svg viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="70" cy="60" r="38" fill="#fffdf8" stroke="#241a15" stroke-width="2.5"/>
        <circle cx="70" cy="60" r="31" stroke="#e2cca8" stroke-width="1.5" stroke-dasharray="4 4"/>
        <path d="M70 28l8 32-8-6-8 6 8-32z" fill="#e25d44"/>
        <path d="M70 92l-8-32 8 6 8-6-8 32z" fill="#4d7c66"/>
        <circle cx="70" cy="60" r="4.5" fill="#f0a830" stroke="#241a15" stroke-width="2"/>
        <text x="70" y="21" text-anchor="middle" font-size="9" font-weight="700" fill="#241a15">N</text>
      </svg>`
    }
  ],
  coupons: [
    {
      id: "MTR-01",
      kicker: "Voucher · Treat",
      title: "Coffee or Treat on Me",
      desc: "Your order, zero debates, anytime you want to grab something good.",
      accent: "#e25d44",
      stubBg: "#fbe8e2"
    },
    {
      id: "MTR-02",
      kicker: "Voucher · Catch-up",
      title: "Uninterrupted Rant / Hang",
      desc: "Full attention, phone face down, snacks ready. Talk about literally anything.",
      accent: "#4d7c66",
      stubBg: "#e3efe8"
    },
    {
      id: "MTR-03",
      kicker: "Voucher · Your Call",
      title: "Pick the Next Hangout",
      desc: "Movie, food spot, random walk, or wild card idea — you hold full veto power.",
      accent: "#b87408",
      stubBg: "#faefd7"
    },
    {
      id: "MTR-04",
      kicker: "Voucher · Anytime",
      title: "Emergency Hype-Up Call",
      desc: "Whenever you need someone to remind you how awesome you actually are.",
      accent: "#b35568",
      stubBg: "#f9e6ea"
    }
  ],
  fortunes: [
    {
      label: "Big Win",
      short: "Big Win",
      color: "#e25d44",
      textColor: "#fff8ee",
      title: "Main-character milestone",
      desc: "Something you've been quietly putting effort into clicks into place in the most satisfying way."
    },
    {
      label: "Road Trip",
      short: "Trip",
      color: "#f7e4cf",
      textColor: "#241a15",
      title: "An unexpected detour",
      desc: "A spontaneous plan turns into one of the best stories you tell all year. Pack light, say yes."
    },
    {
      label: "Best Laugh",
      short: "Laughs",
      color: "#4d7c66",
      textColor: "#fff8ee",
      title: "Can't-breathe laughter",
      desc: "An absurd inside joke is born soon — and you'll definitely still be quoting it next birthday."
    },
    {
      label: "Good News",
      short: "News",
      color: "#f0a830",
      textColor: "#241a15",
      title: "That text you hoped for",
      desc: "A notification arrives on a random afternoon and instantly upgrades the whole week."
    },
    {
      label: "New Song",
      short: "Anthem",
      color: "#d98292",
      textColor: "#fff8ee",
      title: "Your song of the year",
      desc: "You're about to discover a track that goes straight on repeat for 48 hours straight."
    },
    {
      label: "Cozy Era",
      short: "Cozy",
      color: "#fae8dc",
      textColor: "#241a15",
      title: "Guilt-free recharge days",
      desc: "More slow mornings, great meals, and weekends that actually feel restful."
    },
    {
      label: "Plot Twist",
      short: "Twist",
      color: "#2b3f47",
      textColor: "#fff8ee",
      title: "The good kind of plot twist",
      desc: "A surprise opportunity shows up right when you thought the calendar was set."
    },
    {
      label: "Extra Luck",
      short: "Luck",
      color: "#e8c499",
      textColor: "#241a15",
      title: "Green lights all season",
      desc: "Good timing, open tables, lucky finds, and effortless little wins follow you around."
    }
  ]
};

const STORAGE_KEY = `birthday_coupons_${CONFIG.recipientName.toLowerCase().replace(/\s+/g, "_")}`;

/* =============================================================
   HYDRATE TEXT FROM CONFIG
   ============================================================= */
document.title = `Happy Birthday, ${CONFIG.recipientName}`;
document.querySelectorAll("[data-recipient]").forEach((el) => {
  el.textContent = CONFIG.recipientName;
});
document.getElementById("hero-lead").textContent = CONFIG.heroLead;
document.getElementById("letter-greeting").textContent = `Dear ${CONFIG.recipientName},`;
document.getElementById("letter-signoff").textContent = CONFIG.senderSignoff;
document.getElementById("wax-monogram").textContent = CONFIG.recipientName.charAt(0).toUpperCase();

const letterBodyEl = document.getElementById("letter-body");
CONFIG.letterParagraphs.forEach((text) => {
  const p = document.createElement("p");
  p.textContent = text;
  letterBodyEl.appendChild(p);
});

/* =============================================================
   OPTIONAL WEB AUDIO SOUND ENGINE (Muted by default)
   ============================================================= */
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.tuneTimer = null;
    this.isPlayingTune = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(val) {
    this.enabled = val;
    if (val) {
      this.ensureContext();
      this.playTone(587.33, 0.16, "triangle", 0.08, 0);
      this.playTone(880, 0.22, "sine", 0.07, 0.08);
    } else {
      this.stopTune();
    }
  }

  playTone(freq, duration = 0.25, type = "sine", volume = 0.08, delay = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  }

  chimeOpen() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.55, "triangle", 0.07, i * 0.075);
    });
  }

  popConfetti() {
    this.playTone(220, 0.08, "triangle", 0.09, 0);
    this.playTone(720, 0.16, "sine", 0.05, 0.03);
    this.playTone(960, 0.2, "sine", 0.04, 0.07);
  }

  blowWhoosh() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const length = Math.floor(ctx.sampleRate * 0.26);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(750, ctx.currentTime);
    filter.Q.value = 1.6;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
  }

  wishChord() {
    [261.63, 392.0, 493.88, 587.33, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 1.35, "sine", 0.055, i * 0.085);
    });
  }

  sealCrack() {
    this.playTone(320, 0.07, "square", 0.035, 0);
    this.playTone(520, 0.16, "triangle", 0.05, 0.04);
    this.playTone(659.25, 0.35, "sine", 0.045, 0.12);
  }

  cardFlip() {
    this.playTone(440, 0.08, "triangle", 0.045, 0);
    this.playTone(587.33, 0.11, "sine", 0.035, 0.04);
  }

  stampThud() {
    this.playTone(135, 0.14, "triangle", 0.13, 0);
    this.playTone(210, 0.08, "sine", 0.06, 0.02);
  }

  wheelTick() {
    this.playTone(760, 0.04, "triangle", 0.04, 0);
  }

  stopTune() {
    clearTimeout(this.tuneTimer);
    this.isPlayingTune = false;
    const btn = document.getElementById("music-toggle");
    const label = document.getElementById("music-label");
    if (btn && label) {
      btn.setAttribute("aria-pressed", "false");
      label.textContent = "Play tune";
    }
  }

  playBirthdayTune() {
    if (!this.enabled) {
      this.setEnabled(true);
      const st = document.getElementById("sound-toggle");
      st.setAttribute("aria-pressed", "true");
      document.getElementById("sound-label").textContent = "Sound on";
    }
    this.stopTune();
    this.isPlayingTune = true;
    const musicBtn = document.getElementById("music-toggle");
    const musicLabel = document.getElementById("music-label");
    musicBtn.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "Stop tune";

    // Sweet music-box Happy Birthday in C
    const notes = [
      [392.0, 0.32], [392.0, 0.18], [440.0, 0.5], [392.0, 0.5], [523.25, 0.5], [493.88, 0.92],
      [392.0, 0.32], [392.0, 0.18], [440.0, 0.5], [392.0, 0.5], [587.33, 0.5], [523.25, 0.92],
      [392.0, 0.32], [392.0, 0.18], [783.99, 0.5], [659.25, 0.5], [523.25, 0.5], [493.88, 0.5], [440.0, 0.78],
      [698.46, 0.32], [698.46, 0.18], [659.25, 0.5], [523.25, 0.5], [587.33, 0.5], [523.25, 1.15]
    ];

    let elapsed = 0;
    notes.forEach(([freq, dur]) => {
      this.playTone(freq, dur * 1.15, "triangle", 0.068, elapsed);
      this.playTone(freq * 2, dur * 0.7, "sine", 0.018, elapsed);
      elapsed += dur + 0.05;
    });

    this.tuneTimer = setTimeout(() => {
      this.stopTune();
    }, elapsed * 1000 + 180);
  }
}

const audio = new AudioEngine();

const soundToggle = document.getElementById("sound-toggle");
const soundLabel = document.getElementById("sound-label");
const musicToggle = document.getElementById("music-toggle");

soundToggle.addEventListener("click", () => {
  const next = soundToggle.getAttribute("aria-pressed") !== "true";
  soundToggle.setAttribute("aria-pressed", String(next));
  soundLabel.textContent = next ? "Sound on" : "Sound off";
  audio.setEnabled(next);
  musicToggle.hidden = !next;
});

musicToggle.addEventListener("click", () => {
  if (audio.isPlayingTune) {
    audio.stopTune();
  } else {
    audio.playBirthdayTune();
  }
});

/* =============================================================
   CONFETTI & STAR PARTICLES
   ============================================================= */
const confettiCanvas = document.getElementById("confetti-canvas");
const cCtx = confettiCanvas.getContext("2d");
const COLORS = ["#e25d44", "#f0a830", "#4d7c66", "#d98292", "#fff5de", "#2b3f47"];
let particles = [];
let rafId = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function burstConfetti(x, y, count = 65, spread = 1) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finalCount = reduced ? Math.min(count, 16) : count;

  for (let i = 0; i < finalCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (3.5 + Math.random() * 8.5) * spread;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (3.8 * spread),
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.28,
      shape: Math.random() > 0.78 ? "star" : Math.random() > 0.45 ? "rect" : "circle",
      life: 1,
      decay: 0.008 + Math.random() * 0.007,
      gravity: 0.16 + Math.random() * 0.08
    });
  }
  if (!rafId) animateParticles();
}

function drawMiniStar(ctx, size) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
    const b = a + Math.PI / 4;
    ctx.lineTo(Math.cos(b) * (size * 0.34), Math.sin(b) * (size * 0.34));
  }
  ctx.closePath();
  ctx.fill();
}

function animateParticles() {
  cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((p) => p.life > 0.02);

  particles.forEach((p) => {
    p.vy += p.gravity;
    p.vx *= 0.985;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.vRot;
    p.life -= p.decay;

    cCtx.save();
    cCtx.globalAlpha = Math.max(0, p.life);
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rotation);
    cCtx.fillStyle = p.color;
    if (p.shape === "star") {
      drawMiniStar(cCtx, p.w * 0.9);
    } else if (p.shape === "circle") {
      cCtx.beginPath();
      cCtx.arc(0, 0, p.h * 0.55, 0, Math.PI * 2);
      cCtx.fill();
    } else {
      cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    }
    cCtx.restore();
  });

  if (particles.length > 0) {
    rafId = requestAnimationFrame(animateParticles);
  } else {
    rafId = null;
    cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

/* =============================================================
   GIFT UNWRAPPING CURTAIN
   ============================================================= */
const unwrapStage = document.getElementById("unwrap-stage");
const giftBoxBtn = document.getElementById("gift-box-btn");
const openGiftBtn = document.getElementById("open-gift-btn");
const experience = document.getElementById("top");
let isOpening = false;

function openGift() {
  if (isOpening) return;
  isOpening = true;
  unwrapStage.classList.add("gift-stage-opening");
  audio.chimeOpen();

  const rect = giftBoxBtn.getBoundingClientRect();
  setTimeout(() => {
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height * 0.45, 95, 1.15);
  }, 190);

  setTimeout(() => {
    unwrapStage.classList.add("is-hidden");
    document.body.classList.remove("gift-locked");
    experience.removeAttribute("aria-hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
    revealOnScreen();
  }, 780);
}

giftBoxBtn.addEventListener("click", openGift);
openGiftBtn.addEventListener("click", openGift);

document.getElementById("rewrap-btn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => {
    isOpening = false;
    unwrapStage.classList.remove("is-hidden", "gift-stage-opening");
    document.body.classList.add("gift-locked");
    experience.setAttribute("aria-hidden", "true");
  }, 380);
});

/* =============================================================
   HERO CONFETTI POPPER
   ============================================================= */
const confettiBtn = document.getElementById("confetti-btn");
const confettiQuip = document.getElementById("confetti-quip");
const quips = [
  "There we go!",
  "Now it's officially a party.",
  "Okay, one more for good luck.",
  "Living the birthday dream.",
  "Alright, confetti budget officially maxed out."
];
let popCount = 0;

confettiBtn.addEventListener("click", () => {
  const rect = confettiBtn.getBoundingClientRect();
  burstConfetti(rect.left + rect.width / 2, rect.top, 75, 1.1);
  audio.popConfetti();
  confettiQuip.textContent = quips[Math.min(popCount, quips.length - 1)];
  popCount += 1;
});

/* =============================================================
   CHAPTER 2: TWILIGHT CAKE, BLOWABLE CANDLES & WISH JAR
   ============================================================= */
const twilightStars = document.getElementById("twilight-stars");
for (let i = 0; i < 42; i++) {
  const star = document.createElement("span");
  star.className = "night-star";
  const size = 1.5 + Math.random() * 2.8;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 92}%`;
  star.style.setProperty("--dur", `${2.8 + Math.random() * 3.8}s`);
  star.style.setProperty("--delay", `${Math.random() * 3}s`);
  star.style.opacity = String(0.25 + Math.random() * 0.6);
  twilightStars.appendChild(star);
}

const candlesSection = document.getElementById("candles");
const candleEls = Array.from(document.querySelectorAll(".candle"));
const candleHalo = document.getElementById("candle-halo");
const candleStatus = document.getElementById("candle-status");
const blowBtn = document.getElementById("blow-btn");
const blowBtnLabel = document.getElementById("blow-btn-label");
const micBtn = document.getElementById("mic-btn");
const micBtnLabel = document.getElementById("mic-btn-label");
const micFeedback = document.getElementById("mic-feedback");
const relightBtn = document.getElementById("relight-btn");

let wishGranted = false;

function litCandles() {
  return candleEls.filter((c) => c.classList.contains("is-lit"));
}

function updateHalo() {
  const ratio = litCandles().length / candleEls.length;
  candleHalo.style.setProperty("--halo-opacity", String(ratio));
  candleHalo.style.setProperty("--halo-scale", String(0.45 + ratio * 0.62));
}

function extinguishCandle(candle) {
  if (!candle.classList.contains("is-lit")) return;
  candle.classList.remove("is-lit", "is-blowing");
  candle.classList.add("is-smoking");
  const idx = Number(candle.dataset.candle) + 1;
  candle.setAttribute("aria-label", `Candle ${idx}, blown out.`);
  audio.blowWhoosh();
  updateHalo();

  setTimeout(() => {
    candle.classList.remove("is-smoking");
  }, 2200);

  const remaining = litCandles().length;
  if (remaining === 0 && !wishGranted) {
    wishGranted = true;
    candlesSection.setAttribute("data-state", "wished");
    document.body.classList.add("wish-granted");
    candleStatus.textContent = `Wish received! Here's to everything bright ahead, ${CONFIG.recipientName}.`;
    relightBtn.hidden = false;
    blowBtn.hidden = true;
    micBtn.hidden = true;
    stopMicListening();
    audio.wishChord();

    const rect = candlesSection.querySelector(".cake-svg").getBoundingClientRect();
    burstConfetti(rect.left + rect.width * 0.5, rect.top + rect.height * 0.3, 90, 1.15);
    setTimeout(() => burstConfetti(rect.left + rect.width * 0.28, rect.top + rect.height * 0.22, 45, 0.95), 240);
    setTimeout(() => burstConfetti(rect.left + rect.width * 0.72, rect.top + rect.height * 0.22, 45, 0.95), 420);
  } else if (remaining > 0) {
    candleStatus.textContent = `${remaining} candle${remaining === 1 ? "" : "s"} left — keep going!`;
  }
}

candleEls.forEach((candle) => {
  candle.addEventListener("click", () => extinguishCandle(candle));
  candle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      extinguishCandle(candle);
    }
  });
});

// Hold-to-blow button
let blowInterval = null;
let blowProgress = 0;

function startBlowing(e) {
  if (e && e.type === "pointerdown" && e.button !== 0) return;
  if (litCandles().length === 0) return;
  clearInterval(blowInterval);
  litCandles().forEach((c) => c.classList.add("is-blowing"));
  blowBtnLabel.textContent = "Blowing...";

  blowInterval = setInterval(() => {
    blowProgress = Math.min(1, blowProgress + 0.08);
    blowBtn.style.setProperty("--blow", String(blowProgress));
    const threshold = Math.floor(blowProgress * candleEls.length);
    const currentLit = litCandles();
    if (currentLit.length > candleEls.length - threshold) {
      extinguishCandle(currentLit[Math.floor(Math.random() * currentLit.length)]);
    }
    if (litCandles().length === 0) {
      stopBlowing();
    }
  }, 85);
}

function stopBlowing() {
  clearInterval(blowInterval);
  blowInterval = null;
  blowProgress = 0;
  blowBtn.style.setProperty("--blow", "0");
  blowBtnLabel.textContent = "Hold to blow out";
  candleEls.forEach((c) => c.classList.remove("is-blowing"));
}

blowBtn.addEventListener("pointerdown", startBlowing);
window.addEventListener("pointerup", stopBlowing);
window.addEventListener("pointercancel", stopBlowing);
blowBtn.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    const lit = litCandles();
    if (lit.length) extinguishCandle(lit[0]);
  }
});

// Optional microphone blow detection
let micStream = null;
let micRaf = null;
let micCtx = null;

function stopMicListening() {
  cancelAnimationFrame(micRaf);
  micRaf = null;
  if (micStream) {
    micStream.getTracks().forEach((t) => t.stop());
    micStream = null;
  }
  if (micCtx) {
    micCtx.close().catch(() => {});
    micCtx = null;
  }
  micBtn.classList.remove("is-listening");
  micBtnLabel.textContent = "Use mic to blow";
}

micBtn.addEventListener("click", async () => {
  if (micStream) {
    stopMicListening();
    micFeedback.textContent = "";
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    micFeedback.textContent = "Mic isn't supported in this browser — tap the flames or hold the blow button!";
    return;
  }
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const AC = window.AudioContext || window.webkitAudioContext;
    micCtx = new AC();
    const src = micCtx.createMediaStreamSource(micStream);
    const analyser = micCtx.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    let blowCooldown = 0;

    micBtn.classList.add("is-listening");
    micBtnLabel.textContent = "Listening — blow gently";
    micFeedback.textContent = "Blow toward your microphone to put out the flames.";

    const listen = () => {
      if (!micStream) return;
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((sum, v) => sum + v, 0) / data.length;
      if (avg > 44 && blowCooldown <= 0) {
        const lit = litCandles();
        if (lit.length) {
          extinguishCandle(lit[Math.floor(Math.random() * lit.length)]);
          blowCooldown = 14;
        }
      } else {
        blowCooldown = Math.max(0, blowCooldown - 1);
      }
      if (litCandles().length > 0) {
        micRaf = requestAnimationFrame(listen);
      } else {
        stopMicListening();
        micFeedback.textContent = "";
      }
    };
    listen();
  } catch {
    micFeedback.textContent = "No worries! Tap any flame or hold the blow button instead.";
  }
});

relightBtn.addEventListener("click", () => {
  wishGranted = false;
  candlesSection.setAttribute("data-state", "lit");
  document.body.classList.remove("wish-granted");
  candleEls.forEach((c, idx) => {
    c.classList.add("is-lit");
    c.classList.remove("is-smoking", "is-blowing");
    c.setAttribute("aria-label", `Candle ${idx + 1}, lit. Press to blow out.`);
  });
  candleStatus.textContent = "Tap each flame to blow it out, hold the blow button, or use your mic.";
  relightBtn.hidden = true;
  blowBtn.hidden = false;
  micBtn.hidden = false;
  updateHalo();
});

// Secret Wish Jar
const wishForm = document.getElementById("wish-form");
const wishInput = document.getElementById("wish-input");
const wishSky = document.getElementById("wish-sky");
const wishFeedback = document.getElementById("wish-feedback");

wishForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = wishInput.value.trim();
  if (!value) {
    wishFeedback.textContent = "Write a little wish first — even one word counts.";
    wishInput.focus();
    return;
  }
  const star = document.createElement("span");
  star.className = "flying-wish";
  star.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
  star.textContent = `✦ ${value}`;
  wishSky.appendChild(star);
  setTimeout(() => star.remove(), 4300);

  wishInput.value = "";
  wishFeedback.textContent = "Sent up to the stars. Fingers crossed for you.";
  audio.popConfetti();
});

/* =============================================================
   CHAPTER 3: WAX-SEALED ENVELOPE
   ============================================================= */
const envelopeWrap = document.getElementById("envelope-wrap");
const envelopeBtn = document.getElementById("envelope-btn");
const refoldBtn = document.getElementById("refold-btn");

envelopeBtn.addEventListener("click", () => {
  if (envelopeWrap.classList.contains("is-opening") || envelopeWrap.classList.contains("is-open")) return;
  envelopeWrap.classList.add("is-opening");
  envelopeBtn.setAttribute("aria-expanded", "true");
  audio.sealCrack();

  setTimeout(() => {
    envelopeWrap.classList.add("is-open");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        envelopeWrap.classList.add("is-revealed");
      });
    });
  }, 640);
});

refoldBtn.addEventListener("click", () => {
  envelopeWrap.classList.remove("is-revealed");
  setTimeout(() => {
    envelopeWrap.classList.remove("is-open", "is-opening");
    envelopeBtn.setAttribute("aria-expanded", "false");
  }, 300);
});

/* =============================================================
   CHAPTER 4: APPRECIATION POLAROID FLIP DECK
   ============================================================= */
const polaroidGrid = document.getElementById("polaroid-grid");
const deckProgress = document.getElementById("deck-progress");
const flipAllBtn = document.getElementById("flip-all-btn");
const shuffleBtn = document.getElementById("shuffle-btn");
let flippedSet = new Set();
let cardOrder = CONFIG.appreciationCards.map((_, idx) => idx);
let deckBonusFired = false;

function updateDeckProgress() {
  deckProgress.textContent = `${flippedSet.size} of ${CONFIG.appreciationCards.length} flipped`;
  flipAllBtn.textContent = flippedSet.size === CONFIG.appreciationCards.length ? "Flip back" : "Flip all";
  if (flippedSet.size === CONFIG.appreciationCards.length && !deckBonusFired) {
    deckBonusFired = true;
    const rect = polaroidGrid.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, Math.max(120, rect.top + 80), 55, 0.9);
  }
}

function renderPolaroids() {
  polaroidGrid.innerHTML = "";
  cardOrder.forEach((origIdx, visualIdx) => {
    const card = CONFIG.appreciationCards[origIdx];
    const slot = document.createElement("div");
    slot.className = "polaroid-slot reveal is-visible";

    const tape = document.createElement("span");
    tape.className = "washi-tape";
    tape.style.setProperty("--tape-color", card.tapeColor);
    tape.style.setProperty("--tape-rot", card.tapeRot);
    tape.setAttribute("aria-hidden", "true");

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "polaroid-card";
    if (flippedSet.has(origIdx)) btn.classList.add("is-flipped");
    btn.style.setProperty("--card-tilt", card.tilt);
    btn.setAttribute("aria-label", `${card.title}. Tap to flip and read note.`);
    btn.setAttribute("aria-pressed", String(flippedSet.has(origIdx)));

    btn.innerHTML = `
      <span class="polaroid-face polaroid-front">
        <span class="polaroid-art" style="--art-bg:${card.artBg}">${card.art}</span>
        <span class="polaroid-caption">
          <span class="polaroid-title">${card.title}</span>
          <span class="polaroid-index">0${origIdx + 1}</span>
        </span>
      </span>
      <span class="polaroid-face polaroid-back">
        <span>
          <span class="back-num">Note 0${visualIdx + 1}</span>
          <h3 class="back-heading">${card.heading}</h3>
          <p class="back-text">${card.body}</p>
        </span>
        <span class="back-hint">Tap to flip back ↺</span>
      </span>
    `;

    btn.addEventListener("click", () => {
      const nowFlipped = !flippedSet.has(origIdx);
      if (nowFlipped) flippedSet.add(origIdx);
      else flippedSet.delete(origIdx);
      btn.classList.toggle("is-flipped", nowFlipped);
      btn.setAttribute("aria-pressed", String(nowFlipped));
      audio.cardFlip();
      updateDeckProgress();
    });

    slot.append(tape, btn);
    polaroidGrid.appendChild(slot);
  });
  updateDeckProgress();
}

flipAllBtn.addEventListener("click", () => {
  const allFlipped = flippedSet.size === CONFIG.appreciationCards.length;
  if (allFlipped) {
    flippedSet.clear();
  } else {
    CONFIG.appreciationCards.forEach((_, idx) => flippedSet.add(idx));
  }
  audio.cardFlip();
  renderPolaroids();
});

shuffleBtn.addEventListener("click", () => {
  for (let i = cardOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cardOrder[i], cardOrder[j]] = [cardOrder[j], cardOrder[i]];
  }
  audio.cardFlip();
  renderPolaroids();
});

renderPolaroids();

/* =============================================================
   CHAPTER 5: REDEEMABLE BIRTHDAY COUPONS
   ============================================================= */
const couponGrid = document.getElementById("coupon-grid");
const resetCouponsBtn = document.getElementById("reset-coupons-btn");

function loadClaimedCoupons() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveClaimedCoupons(set) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // Ignore storage restrictions
  }
}

let claimedCoupons = loadClaimedCoupons();

function renderCoupons() {
  couponGrid.innerHTML = "";
  CONFIG.coupons.forEach((c) => {
    const claimed = claimedCoupons.has(c.id);
    const article = document.createElement("article");
    article.className = `coupon reveal is-visible${claimed ? " is-claimed" : ""}`;
    article.style.setProperty("--accent", c.accent);
    article.style.setProperty("--stub-bg", c.stubBg);

    article.innerHTML = `
      <div class="coupon-main">
        <span class="coupon-kicker">${c.kicker}</span>
        <h3 class="coupon-title">${c.title}</h3>
        <p class="coupon-desc">${c.desc}</p>
      </div>
      <div class="coupon-stub">
        <span class="coupon-code">${c.id}</span>
        <button type="button" class="coupon-btn" ${claimed ? "disabled" : ""}>
          ${claimed ? "Claimed ✓" : "Claim ticket"}
        </button>
      </div>
      <span class="coupon-stamp" aria-hidden="true">REDEEMED</span>
    `;

    const btn = article.querySelector(".coupon-btn");
    btn.addEventListener("click", () => {
      if (claimedCoupons.has(c.id)) return;
      claimedCoupons.add(c.id);
      saveClaimedCoupons(claimedCoupons);
      article.classList.add("is-claimed");
      btn.textContent = "Claimed ✓";
      btn.disabled = true;
      resetCouponsBtn.hidden = false;
      audio.stampThud();

      const rect = article.getBoundingClientRect();
      burstConfetti(rect.left + rect.width * 0.5, rect.top + rect.height * 0.45, 36, 0.8);
    });

    couponGrid.appendChild(article);
  });
  resetCouponsBtn.hidden = claimedCoupons.size === 0;
}

resetCouponsBtn.addEventListener("click", () => {
  claimedCoupons.clear();
  saveClaimedCoupons(claimedCoupons);
  renderCoupons();
});

renderCoupons();

/* =============================================================
   CHAPTER 6: YEAR-AHEAD FORTUNE WHEEL
   ============================================================= */
const wheelSvg = document.getElementById("fortune-wheel");
const spinBtn = document.getElementById("spin-btn");
const spinCtaBtn = document.getElementById("spin-cta-btn");
const readoutTag = document.getElementById("readout-tag");
const readoutTitle = document.getElementById("readout-title");
const readoutDesc = document.getElementById("readout-desc");

function buildWheel() {
  const ns = "http://www.w3.org/2000/svg";
  const cx = 180;
  const cy = 180;
  const r = 166;
  const count = CONFIG.fortunes.length;
  const sliceDeg = 360 / count;

  // Outer cream rim
  const rim = document.createElementNS(ns, "circle");
  rim.setAttribute("cx", cx);
  rim.setAttribute("cy", cy);
  rim.setAttribute("r", 174);
  rim.setAttribute("fill", "#fffdf8");
  rim.setAttribute("stroke", "#241a15");
  rim.setAttribute("stroke-width", "3");
  wheelSvg.appendChild(rim);

  CONFIG.fortunes.forEach((item, i) => {
    const startAngle = ((i * sliceDeg - 90) * Math.PI) / 180;
    const endAngle = (((i + 1) * sliceDeg - 90) * Math.PI) / 180;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);

    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`);
    path.setAttribute("fill", item.color);
    path.setAttribute("stroke", "#fff8ee");
    path.setAttribute("stroke-width", "2.5");
    wheelSvg.appendChild(path);

    // Label rotated radially
    const midDeg = i * sliceDeg + sliceDeg / 2 - 90;
    const rad = (midDeg * Math.PI) / 180;
    const tx = cx + 112 * Math.cos(rad);
    const ty = cy + 112 * Math.sin(rad);

    const text = document.createElementNS(ns, "text");
    text.setAttribute("x", tx);
    text.setAttribute("y", ty);
    text.setAttribute("fill", item.textColor);
    text.setAttribute("font-size", "13.5");
    text.setAttribute("font-weight", "700");
    text.setAttribute("font-family", "Plus Jakarta Sans, sans-serif");
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "middle");
    text.setAttribute("transform", `rotate(${midDeg + (midDeg > 90 && midDeg < 270 ? 180 : 0)} ${tx} ${ty})`);
    text.textContent = item.short;
    wheelSvg.appendChild(text);

    // Outer brass pin
    const px = cx + 168 * Math.cos(startAngle);
    const py = cy + 168 * Math.sin(startAngle);
    const pin = document.createElementNS(ns, "circle");
    pin.setAttribute("cx", px);
    pin.setAttribute("cy", py);
    pin.setAttribute("r", "3.2");
    pin.setAttribute("fill", "#241a15");
    wheelSvg.appendChild(pin);
  });
}

buildWheel();

let currentDeg = 0;
let spinning = false;

function spinWheel() {
  if (spinning) return;
  spinning = true;
  spinBtn.disabled = true;
  spinCtaBtn.disabled = true;
  readoutTag.textContent = "Spinning...";
  readoutTitle.textContent = "Consulting the birthday vibes";
  readoutDesc.textContent = "No take-backs unless you spin again (okay, take-backs are allowed).";

  const count = CONFIG.fortunes.length;
  const sliceDeg = 360 / count;
  const winnerIdx = Math.floor(Math.random() * count);
  // Slice midpoint sits at winnerIdx * sliceDeg + sliceDeg/2 clockwise from 12 o'clock.
  // To align it under the top pointer (0deg), rotation mod 360 must equal (360 - midpoint).
  const targetMod = (360 - (winnerIdx * sliceDeg + sliceDeg / 2)) % 360;
  const currentMod = ((currentDeg % 360) + 360) % 360;
  const delta = (targetMod - currentMod + 360) % 360;
  const extraTurns = 5 * 360 + (Math.random() * 14 - 7); // gentle organic wobble within slice
  const startDeg = currentDeg;
  const endDeg = currentDeg + extraTurns + delta;
  const duration = 3900;
  const startTime = performance.now();
  let lastSliceTick = -1;

  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    // Smooth ease-out quint
    const eased = 1 - Math.pow(1 - t, 4.2);
    currentDeg = startDeg + (endDeg - startDeg) * eased;
    wheelSvg.style.transform = `rotate(${currentDeg}deg)`;

    const sliceCounter = Math.floor(currentDeg / sliceDeg);
    if (sliceCounter !== lastSliceTick) {
      lastSliceTick = sliceCounter;
      audio.wheelTick();
    }

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      spinning = false;
      spinBtn.disabled = false;
      spinCtaBtn.disabled = false;
      const fortune = CONFIG.fortunes[winnerIdx];
      readoutTag.textContent = "Your forecast";
      readoutTitle.textContent = fortune.title;
      readoutDesc.textContent = fortune.desc;
      spinCtaBtn.textContent = "Spin again";
      audio.popConfetti();
      const rect = wheelSvg.getBoundingClientRect();
      burstConfetti(rect.left + rect.width / 2, rect.top + 36, 48, 0.9);
    }
  }

  requestAnimationFrame(step);
}

spinBtn.addEventListener("click", spinWheel);
spinCtaBtn.addEventListener("click", spinWheel);

/* =============================================================
   FINALE: DOWNLOADABLE KEEPSAKE CARD (PNG) & COPY LINK
   ============================================================= */
document.getElementById("download-card-btn").addEventListener("click", () => {
  const w = 1200;
  const h = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Cream background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#fffaf2");
  bg.addColorStop(1, "#f4e5d1");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Outer & inner letterpress frames
  ctx.strokeStyle = "#d4bc9c";
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, w - 112, h - 112);
  ctx.strokeStyle = "rgba(226, 93, 68, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(82, 82, w - 164, h - 164);

  // Confetti specks
  const palette = ["#e25d44", "#f0a830", "#4d7c66", "#d98292"];
  for (let i = 0; i < 42; i++) {
    ctx.save();
    ctx.translate(120 + ((i * 239) % (w - 240)), 130 + ((i * 347) % (h - 260)));
    ctx.rotate((i * 1.1) % Math.PI);
    ctx.fillStyle = palette[i % palette.length];
    ctx.globalAlpha = 0.25;
    if (i % 3 === 0) {
      drawMiniStar(ctx, 11);
    } else {
      ctx.fillRect(-10, -5, 20, 10);
    }
    ctx.restore();
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#846f62";
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("KEEPSAKE EDITION", w / 2, 235);

  // Decorative emblem
  ctx.fillStyle = "#e25d44";
  ctx.save();
  ctx.translate(w / 2, 315);
  drawMiniStar(ctx, 22);
  ctx.restore();

  // Headline
  ctx.fillStyle = "#241a15";
  ctx.font = '500 112px Georgia, "Times New Roman", serif';
  ctx.fillText("Happy Birthday,", w / 2, 540);

  ctx.fillStyle = "#e25d44";
  ctx.font = 'italic 600 148px Georgia, "Times New Roman", serif';
  ctx.fillText(`${CONFIG.recipientName}.`, w / 2, 700);

  // Simple minimal illustrated cake on card
  ctx.save();
  ctx.translate(w / 2, 910);
  // Plate
  ctx.fillStyle = "#d9c2a5";
  ctx.beginPath();
  ctx.ellipse(0, 124, 175, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Bottom tier
  ctx.fillStyle = "#f4dccb";
  ctx.fillRect(-125, 22, 250, 96);
  ctx.fillStyle = "#f0a830";
  ctx.fillRect(-125, 76, 250, 14);
  // Top tier
  ctx.fillStyle = "#f0bfc8";
  ctx.fillRect(-85, -56, 170, 78);
  // Cream tops
  ctx.fillStyle = "#fffaf3";
  ctx.fillRect(-125, 16, 250, 18);
  ctx.fillRect(-85, -62, 170, 16);
  // Three candles
  [-42, 0, 42].forEach((cx, i) => {
    ctx.fillStyle = ["#e25d44", "#4d7c66", "#f0a830"][i];
    ctx.fillRect(cx - 7, -118, 14, 56);
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.ellipse(cx, -138, 10, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff7cc";
    ctx.beginPath();
    ctx.ellipse(cx, -135, 5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Warm quote
  ctx.fillStyle = "#5c493e";
  ctx.font = '400 34px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Here's to slow mornings, bold wins,", w / 2, 1185);
  ctx.fillText("great music, and the best laughs ahead.", w / 2, 1238);

  // Signoff
  ctx.fillStyle = "#e25d44";
  ctx.font = 'italic 500 44px Georgia, "Times New Roman", serif';
  ctx.fillText(CONFIG.senderSignoff, w / 2, 1385);

  const link = document.createElement("a");
  link.download = `happy-birthday-${CONFIG.recipientName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  audio.popConfetti();
});

const copyLinkBtn = document.getElementById("copy-link-btn");
const copyLinkLabel = document.getElementById("copy-link-label");

copyLinkBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    copyLinkLabel.textContent = "Copied!";
  } catch {
    copyLinkLabel.textContent = "Share this page";
  }
  setTimeout(() => {
    copyLinkLabel.textContent = "Copy link";
  }, 2000);
});

/* =============================================================
   SCROLL REVEAL & CHAPTER NAV OBSERVER
   ============================================================= */
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

function revealOnScreen() {
  revealEls.forEach((el) => revealObserver.observe(el));
}

const chapterNav = document.querySelector(".chapter-nav");
const chapterDots = Array.from(document.querySelectorAll(".chapter-dot"));
const chapterSections = chapterDots.map((d) => document.getElementById(d.dataset.chapter)).filter(Boolean);

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      chapterDots.forEach((dot) => dot.classList.toggle("active", dot.dataset.chapter === id));
      chapterNav.classList.toggle("on-dark", id === "candles");
    });
  },
  { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
);

chapterSections.forEach((sec) => spyObserver.observe(sec));
