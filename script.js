document.addEventListener("DOMContentLoaded", () => {
  initLanguageSwitcher();
  initEnvelope();
  initGallery();
  initForgivenessSection();
  initRevealAnimations();
  initPetalsCanvas();
  initCalmMusic();
  initLeaveGate();
  initCelebration();
});

function initLanguageSwitcher() {
  const buttons = document.querySelectorAll(".lang-btn");
  const html = document.documentElement;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.setLang;
      document.body.setAttribute("data-lang", mode);
      html.lang = mode === "en" ? "en" : "ar";
      html.dir = mode === "en" ? "ltr" : "rtl";

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
}

function initEnvelope() {
  const envelope = document.getElementById("envelope");
  const letterPaper = document.getElementById("letter-paper");
  const closeBtn = document.getElementById("close-letter-btn");
  const jumpBtn = document.getElementById("open-letter-jump");
  const letterSection = document.getElementById("letter-section");

  let opening = false;

  function revealLetter() {
    envelope.classList.remove("opening");
    envelope.classList.add("opened");
    envelope.setAttribute("aria-expanded", "true");
    letterPaper.classList.add("open");
    letterPaper.setAttribute("aria-hidden", "false");
    opening = false;
  }

  function openLetter() {
    if (opening || envelope.classList.contains("opened")) return;
    const reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      revealLetter();
      return;
    }
    opening = true;
    envelope.classList.add("opening");
    bloomFromEnvelope(envelope);
    window.dispatchEvent(new CustomEvent("petalBurst"));
    setTimeout(revealLetter, 3000);
  }

  function closeLetter() {
    letterPaper.classList.remove("open");
    letterPaper.setAttribute("aria-hidden", "true");
    envelope.classList.remove("opened");
    envelope.classList.remove("opening");
    envelope.setAttribute("aria-expanded", "false");
  }

  envelope.addEventListener("click", openLetter);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLetter();
    }
  });

  closeBtn.addEventListener("click", closeLetter);

  jumpBtn.addEventListener("click", () => {
    letterSection.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(openLetter, 800);
  });
}

function initGallery() {
  const frames = document.querySelectorAll(".photo-frame");

  frames.forEach((frame) => {
    const img = frame.querySelector("img");
    const input = frame.querySelector(".photo-input");

    const markMissing = () => frame.classList.add("missing");
    const markLoaded = () => frame.classList.remove("missing");

    img.addEventListener("error", markMissing);
    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) markLoaded();
    });

    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    }

    input.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        img.src = ev.target.result;
        markLoaded();
      };
      reader.readAsDataURL(file);
    });
  });
}

function initForgivenessSection() {
  const forgiveBtn = document.getElementById("btn-forgive");
  const upsetBtn = document.getElementById("btn-upset");
  const actions = document.getElementById("forgive-actions");
  const message = document.getElementById("forgive-message");
  const success = document.getElementById("forgive-success");

  const gentleReplies = [
    {
      ar: "حقك عليا والله.. خدي وقتك، بس افتكري إن ٤ سنين معاكي علموني إن زعلك أغلى من أي عند 🤍",
      en: "You have every right to take your time. Just remember 4 years with you taught me your heart matters more than pride 🤍"
    },
    {
      ar: "أنا لسه مستني ضحكتك يا مريم.. ومستعد أصالحك ألف مرة لحد ما قلبك يرتاح 🌸",
      en: "I am still waiting for your smile, Mariam... and I will apologize a thousand times until your heart feels light 🌸"
    },
    {
      ar: "تاريخنا ١١/١١/٢٠١١ وأيامنا الحلوة تستاهل إننا نعدي أي زعل.. ممكن فرصة أصالحك؟ ✨",
      en: "Everything we share and our special 11/11/2011 deserve a soft fresh start... can I make it up to you? ✨"
    }
  ];

  let upsetClicks = 0;

  upsetBtn.addEventListener("click", () => {
    const reply = gentleReplies[upsetClicks % gentleReplies.length];
    upsetClicks += 1;

    message.innerHTML = `
      <span class="t-ar">${reply.ar}</span>
      <span class="t-en">${reply.en}</span>
    `;

    const scale = Math.min(1 + upsetClicks * 0.06, 1.18);
    forgiveBtn.style.transform = `scale(${scale})`;

    if (upsetClicks >= 3) {
      upsetBtn.style.opacity = "0.7";
    }
  });

  forgiveBtn.addEventListener("click", () => {
    actions.hidden = true;
    message.hidden = true;
    success.hidden = false;
    window.dispatchEvent(new CustomEvent("petalBurst"));
  });
}

function initRevealAnimations() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initPetalsCanvas() {
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const colors = [
    "rgba(216, 138, 152, 0.35)",
    "rgba(232, 180, 188, 0.4)",
    "rgba(214, 174, 132, 0.3)"
  ];

  function createPetal(fromTop = false) {
    return {
      x: Math.random() * width,
      y: fromTop ? -20 : Math.random() * height,
      size: 5 + Math.random() * 7,
      speedY: 0.4 + Math.random() * 0.7,
      speedX: (Math.random() - 0.5) * 0.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  const petals = Array.from({ length: 22 }, () => createPetal(false));

  window.addEventListener("petalBurst", () => {
    for (let i = 0; i < 24; i += 1) {
      petals.push(createPetal(true));
    }
    setTimeout(() => {
      while (petals.length > 22) petals.pop();
    }, 6000);
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    petals.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 0.25;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }

  draw();
}

function initCalmMusic() {
  const toggleBtn = document.getElementById("music-toggle");
  const audio = document.getElementById("bg-music");
  if (!toggleBtn || !audio) return;

  const TARGET_VOLUME = 0.5;
  let fadeTimer = null;
  let pausedByUser = false;

  function fadeTo(target, ms = 1200, done) {
    clearInterval(fadeTimer);
    const steps = 24;
    const stepTime = ms / steps;
    const delta = (target - audio.volume) / steps;
    let i = 0;
    fadeTimer = setInterval(() => {
      i += 1;
      audio.volume = Math.min(1, Math.max(0, audio.volume + delta));
      if (i >= steps) {
        clearInterval(fadeTimer);
        audio.volume = target;
        if (done) done();
      }
    }, stepTime);
  }

  function startMusic() {
    if (!audio.paused) return Promise.resolve();
    audio.volume = 0;
    return audio.play().then(() => {
      toggleBtn.classList.add("playing");
      fadeTo(TARGET_VOLUME);
    }).catch((err) => {
      toggleBtn.classList.remove("playing");
      throw err;
    });
  }

  function stopMusic() {
    fadeTo(0, 600, () => audio.pause());
    toggleBtn.classList.remove("playing");
  }

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    detachFirstInteraction();
    if (audio.paused) {
      pausedByUser = false;
      startMusic().catch(() => {});
    } else {
      pausedByUser = true;
      stopMusic();
    }
  });

  const gestureEvents = ["pointerdown", "pointerup", "mousedown", "touchend", "click", "keydown"];

  function detachFirstInteraction() {
    gestureEvents.forEach((evt) => document.removeEventListener(evt, firstInteraction));
  }

  function firstInteraction(e) {
    if (toggleBtn.contains(e.target) || pausedByUser) return;
    if (document.body.classList.contains("gated")) return;
    if (!audio.paused) {
      detachFirstInteraction();
      return;
    }
    startMusic().then(detachFirstInteraction).catch(() => {});
  }

  gestureEvents.forEach((evt) => document.addEventListener(evt, firstInteraction));

  // Guessing gate with password "mariam2011"
  const gate = document.getElementById("welcome-gate");
  const gateBtn = document.getElementById("gate-btn");
  const gateInput = document.getElementById("gate-input");
  const gateError = document.getElementById("gate-error");

  const REQUIRED_PASSWORD = "mariam2011";
  let wrongGuesses = 0;

  const guessHints = [
    {
      ar: "مش دي.. جرّبي تخمني تاني 👀",
      en: "Not that one... try another guess 👀"
    },
    {
      ar: "تلميح: اسمك + سنة مميزة أوي 😉",
      en: "Hint: your name + a very special year 😉"
    },
    {
      ar: "قربتي أوي: اسمك بالإنجليزي وجنبه 2011 🤍",
      en: "So close: your name in English followed by 2011 🤍"
    }
  ];

  function unlock() {
    startMusic().then(detachFirstInteraction).catch(() => {});
    if (gate) {
      gate.classList.add("hide");
      setTimeout(() => {
        if (gate && gate.parentNode) gate.remove();
      }, 850);
    }
    window.dispatchEvent(new CustomEvent("passwordUnlocked"));
  }

  function tryUnlock() {
    const entered = (gateInput.value || "").trim().toLowerCase();
    if (entered === REQUIRED_PASSWORD) {
      unlock();
    } else {
      const hint = guessHints[Math.min(wrongGuesses, guessHints.length - 1)];
      wrongGuesses += 1;
      gateError.innerHTML = `<span class="t-ar">${hint.ar}</span><span class="t-en">${hint.en}</span>`;
      const box = gate.querySelector(".gate-inner");
      box.classList.remove("shake");
      void box.offsetWidth;
      box.classList.add("shake");
      gateInput.select();
    }
  }

  if (gate && gateBtn && gateInput) {
    gateBtn.addEventListener("click", tryUnlock);
    gateInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") tryUnlock();
    });
    setTimeout(() => gateInput.focus(), 300);
  } else {
    document.body.classList.remove("gated");
  }

  if (!gate) startMusic().then(detachFirstInteraction).catch(() => {});
}

function initCelebration() {
  const btn = document.getElementById("btn-celebrate");
  if (!btn) return;

  const canvas = document.createElement("canvas");
  canvas.id = "confetti-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const colors = ["#b85d6e", "#e8c2c8", "#c39a6b", "#f7e6e4", "#d97b8c", "#ffffff"];
  let pieces = [];
  let running = false;

  function spawn(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
      const speed = 6 + Math.random() * 9;
      pieces.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        round: Math.random() < 0.3,
        life: 0
      });
    }
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    pieces.forEach((p) => {
      p.vy += 0.22;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.spin;
      p.life += 1;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, 1 - p.life / 260);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    });

    pieces = pieces.filter((p) => p.life < 260 && p.y < height + 40);

    if (pieces.length) {
      requestAnimationFrame(frame);
    } else {
      running = false;
      ctx.clearRect(0, 0, width, height);
    }
  }

  btn.addEventListener("click", () => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    spawn(cx, cy, 90);
    spawn(width * 0.1, height, 60);
    spawn(width * 0.9, height, 60);
    setTimeout(() => spawn(cx, cy, 70), 350);

    window.dispatchEvent(new CustomEvent("petalBurst"));

    if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  });
}

function initLeaveGate() {
  const leaveGate = document.getElementById("leave-gate");
  const yesBtn = document.getElementById("leave-yes");
  const noBtn = document.getElementById("leave-no");
  const msg = document.getElementById("leave-msg");

  function openSite() {
    document.body.classList.remove("gated");
    document.body.style.overflow = "";
    document.body.style.background = "";
  }

  if (!leaveGate || !yesBtn || !noBtn) {
    window.addEventListener("passwordUnlocked", openSite);
    return;
  }

  const replies = [
    { ar: "مش هتعرفي تدوسي عليها 😏", en: "You can't press it 😏" },
    { ar: "حاولي تاني.. بس مش هتعرفي 🤍", en: "Try again... you won't manage 🤍" },
    { ar: "حتى الزرار مش عايز يسيبني 🥹", en: "Even the button doesn't want to leave me 🥹" }
  ];

  let dodges = 0;
  let lastDodge = 0;

  function overlaps(x, y, w, h, rect) {
    const pad = 16;
    return !(
      x + w + pad < rect.left ||
      x - pad > rect.right ||
      y + h + pad < rect.top ||
      y - pad > rect.bottom
    );
  }

  function dodge(fromX, fromY) {
    const now = Date.now();
    if (now - lastDodge < 120) return;
    lastDodge = now;

    const w = yesBtn.offsetWidth;
    const h = yesBtn.offsetHeight;
    const margin = 14;
    const maxX = Math.max(margin, window.innerWidth - w - margin);
    const maxY = Math.max(margin, window.innerHeight - h - margin);
    const noRect = noBtn.getBoundingClientRect();

    let x = margin;
    let y = margin;
    for (let i = 0; i < 40; i += 1) {
      x = margin + Math.random() * (maxX - margin);
      y = margin + Math.random() * (maxY - margin);
      const farFromPointer =
        fromX == null || Math.hypot(x + w / 2 - fromX, y + h / 2 - fromY) > 140;
      if (farFromPointer && !overlaps(x, y, w, h, noRect)) break;
    }

    yesBtn.classList.add("runaway");
    yesBtn.style.left = `${x}px`;
    yesBtn.style.top = `${y}px`;
    yesBtn.style.right = "auto";
    yesBtn.style.bottom = "auto";

    const reply = replies[dodges % replies.length];
    dodges += 1;
    msg.innerHTML = `<span class="t-ar">${reply.ar}</span><span class="t-en">${reply.en}</span>`;
  }

  yesBtn.addEventListener("pointerenter", (e) => dodge(e.clientX, e.clientY));
  yesBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    dodge(e.clientX, e.clientY);
  });
  yesBtn.addEventListener(
    "touchstart",
    (e) => {
      e.preventDefault();
      const t = e.touches && e.touches[0];
      dodge(t ? t.clientX : null, t ? t.clientY : null);
    },
    { passive: false }
  );
  yesBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dodge(e.clientX, e.clientY);
  });
  yesBtn.addEventListener("focus", () => {
    yesBtn.blur();
    dodge(null, null);
  });

  window.addEventListener("passwordUnlocked", () => {
    leaveGate.classList.remove("hide");
    leaveGate.setAttribute("aria-hidden", "false");
  });

  noBtn.addEventListener("click", () => {
    openSite();
    leaveGate.classList.add("hide");
    leaveGate.setAttribute("aria-hidden", "true");
    window.dispatchEvent(new CustomEvent("petalBurst"));
    setTimeout(() => {
      if (leaveGate && leaveGate.parentNode) leaveGate.remove();
    }, 850);
  });
}

/* ---------- Flowers blooming out of the envelope ---------- */
const BLOOM_PALETTES = [
  { rings: ["#f6c3cf", "#f0a1b5", "#e47f9b", "#cf5a7c"], gold: false },
  { rings: ["#fff8ec", "#f8ead6", "#f1dbc0", "#e8c9a6"], gold: true },
  { rings: ["#e4505f", "#cc364c", "#ac2540", "#8a1a33"], gold: true },
  { rings: ["#fbdde3", "#f7c3cf", "#f0a6b8", "#e68aa2"], gold: false },
  { rings: ["#f9c9c0", "#f4a99f", "#ea857f", "#d9615f"], gold: false }
];

function flowerSvgWrap(inner) {
  return `<svg viewBox="-50 -50 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

function roseFlower() {
  const pal = BLOOM_PALETTES[Math.floor(Math.random() * BLOOM_PALETTES.length)];
  const counts = [9, 8, 6, 5];
  let out = "";
  for (let k = 0; k < 4; k += 1) {
    const reach = 46 - k * 10.5;
    const offset = Math.random() * 360;
    for (let j = 0; j < counts[k]; j += 1) {
      const rot = offset + (j * 360) / counts[k] + Math.random() * 8;
      out += `<ellipse cx="0" cy="${-reach * 0.45}" rx="${reach * 0.52}" ry="${reach * 0.62}" transform="rotate(${rot})" fill="${pal.rings[k]}" stroke="rgba(110,30,55,0.18)" stroke-width="0.6"/>`;
    }
  }
  if (pal.gold) {
    for (let i = 0; i < 10; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const d = Math.random() * 6;
      out += `<circle cx="${Math.cos(a) * d}" cy="${Math.sin(a) * d}" r="1.7" fill="${i % 2 ? "#e3a93a" : "#f3cf6b"}"/>`;
    }
  } else {
    out += `<circle r="4.2" fill="${pal.rings[3]}" stroke="rgba(110,30,55,0.25)" stroke-width="0.6"/>`;
  }
  return flowerSvgWrap(out);
}

function hydrangeaFlower() {
  const tones = ["#f4b3c6", "#f9cbd8", "#ec94b0", "#f7d9e3"];
  let out = "";
  for (let i = 0; i < 18; i += 1) {
    const a = Math.random() * Math.PI * 2;
    const d = Math.sqrt(Math.random()) * 31;
    const cx = Math.cos(a) * d;
    const cy = Math.sin(a) * d;
    const tone = tones[Math.floor(Math.random() * tones.length)];
    [[-5, 0], [5, 0], [0, -5], [0, 5]].forEach(([dx, dy]) => {
      out += `<circle cx="${cx + dx}" cy="${cy + dy}" r="6.2" fill="${tone}" stroke="rgba(150,60,90,0.16)" stroke-width="0.5"/>`;
    });
    out += `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#fbe9a8"/>`;
  }
  return flowerSvgWrap(out);
}

function lilyFlower() {
  const petal = "M0 0 C 11 -10 13 -32 0 -47 C -13 -32 -11 -10 0 0 Z";
  let out = "";
  const offset = Math.random() * 40;
  for (let i = 0; i < 6; i += 1) {
    const rot = offset + i * 60 + Math.random() * 6;
    out += `<path d="${petal}" transform="rotate(${rot})" fill="#f8c4b4" stroke="rgba(150,50,50,0.25)" stroke-width="0.6"/>`;
    out += `<path d="${petal}" transform="rotate(${rot}) scale(0.5 0.78)" fill="#f09a8f" opacity="0.55"/>`;
  }
  for (let i = 0; i < 5; i += 1) {
    const ang = -50 + i * 25 + Math.random() * 10;
    const len = 20 + Math.random() * 9;
    out += `<g transform="rotate(${ang})"><line x1="0" y1="0" x2="0" y2="${-len}" stroke="#b8574a" stroke-width="0.9"/><circle cx="0" cy="${-len}" r="2.3" fill="#8d3a2c"/></g>`;
  }
  return flowerSvgWrap(out);
}

function bloomFromEnvelope(envelope) {
  const rect = envelope.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const ox = rect.left + rect.width / 2;
  const oy = rect.top + rect.height * 0.3;
  const k = Math.max(0.55, Math.min(1, vw / 760));

  const layer = document.createElement("div");
  layer.id = "bloom-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const rows = [
    { r: 60, n: 3 },
    { r: 130, n: 6 },
    { r: 205, n: 8 },
    { r: 275, n: 8 }
  ];
  if (vw < 520) rows.pop();

  const items = [];
  rows.forEach((row, ri) => {
    const spread = 38 + ri * 14;
    for (let i = 0; i < row.n; i += 1) {
      const angle = -spread + (2 * spread * (i + 0.5)) / row.n + (Math.random() - 0.5) * 12;
      const a = (angle * Math.PI) / 180;
      const size = (96 + Math.random() * 50 - ri * 6) * k;
      let fx = ox + Math.sin(a) * row.r * 1.25 * k;
      let fy = oy - Math.cos(a) * row.r * 0.95 * k - 10 * k;
      fx = Math.min(vw - size / 2 - 6, Math.max(size / 2 + 6, fx));
      fy = Math.min(vh - size / 2 - 6, Math.max(size / 2 + 6, fy));

      const pick = Math.random();
      let svg;
      if (ri === 0 || pick < 0.55) svg = roseFlower();
      else if (pick < 0.75) svg = hydrangeaFlower();
      else svg = lilyFlower();

      items.push({ ri, i, size, x: fx - ox, y: fy - oy, svg });
    }
  });

  // outer flowers first so the inner ones sit on top
  items.slice().reverse().forEach((it) => {
    const el = document.createElement("div");
    el.className = "bloom-flower";
    el.style.width = `${it.size}px`;
    el.style.height = `${it.size}px`;
    el.style.left = `${ox - it.size / 2}px`;
    el.style.top = `${oy - it.size / 2}px`;
    el.innerHTML = it.svg;
    layer.appendChild(el);

    const rot = (Math.random() - 0.5) * 120;
    el.animate(
      [
        { transform: `translate(0px, ${30 * k}px) scale(0.08) rotate(${-50 + Math.random() * 20}deg)`, opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { transform: `translate(${it.x * 1.03}px, ${it.y * 1.03}px) scale(1.14) rotate(${rot * 0.6}deg)`, offset: 0.75 },
        { transform: `translate(${it.x}px, ${it.y}px) scale(1) rotate(${rot}deg)`, opacity: 1 }
      ],
      {
        duration: 1000 + Math.random() * 350,
        delay: it.ri * 130 + it.i * 35 + Math.random() * 120,
        easing: "cubic-bezier(0.2, 0.8, 0.25, 1)",
        fill: "both"
      }
    );
  });

  layer.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 1500,
    delay: 2300,
    fill: "forwards"
  });
  setTimeout(() => layer.remove(), 4300);
}
