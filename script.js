"use strict";
const $ = id => document.getElementById(id);
const all = s => document.querySelectorAll(s);

setTimeout(() => $("loader").classList.add("hidden"), 800);

let toastTimer;
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 3000);
}

/* Menyu va mavzu */
$("menu").onclick = () => $("nav").classList.toggle("open");
all("#nav a").forEach(a => a.onclick = () => $("nav").classList.remove("open"));
$("theme").onclick = () => document.body.classList.toggle("dark-theme");

/* Qor */
for (let i = 0; i < 65; i++) {
  const f = document.createElement("span");
  f.textContent = i % 3 ? "•" : "❄";
  f.style.cssText = `left:${Math.random() * 100}%;font-size:${7 + Math.random() * 13}px;animation-duration:${8 + Math.random() * 13}s;animation-delay:${-Math.random() * 20}s`;
  $("snow").appendChild(f);
}
$("snowButton").onclick = () => {
  const off = $("snow").style.display !== "none";
  $("snow").style.display = off ? "none" : "block";
  $("snowButton").textContent = off ? "Qorni yoqish ❄" : "Qorni to‘xtatish ✨";
};

/* Salyut (Fireworks) */
const fwCanvas = $("fireworksCanvas");
const fwCtx = fwCanvas.getContext("2d");
let particles = [];
function resizeFw() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
resizeFw();
window.addEventListener("resize", resizeFw);

function launchFirework(x = Math.random() * fwCanvas.width * 0.8 + fwCanvas.width * 0.1, y = Math.random() * fwCanvas.height * 0.45 + 60) {
  const palette = ["#ffd24a", "#ff4d6d", "#4cc9f0", "#72efdd", "#ffffff", "#ff9f1c"];
  const color = palette[Math.floor(Math.random() * palette.length)];
  for (let i = 0; i < 55; i++) {
    const angle = (Math.PI * 2 * i) / 55 + Math.random() * 0.1;
    const speed = 2 + Math.random() * 5.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.014 + Math.random() * 0.015,
      color
    });
  }
}

$("fireworksBtn").onclick = () => {
  toast("Salyut boshlandi! 🎆");
  for (let i = 0; i < 5; i++) {
    setTimeout(() => launchFirework(), i * 260);
  }
};

(function animFw() {
  requestAnimationFrame(animFw);
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  particles = particles.filter(p => p.alpha > 0.02);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.07;
    p.vx *= 0.985;
    p.alpha -= p.decay;
    fwCtx.save();
    fwCtx.globalAlpha = p.alpha;
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
    fwCtx.fill();
    fwCtx.restore();
  }
})();

/* Hisoblagich va soatlar */
function tick() {
  const d = Math.max(0, new Date("2027-01-01T00:00:00+05:00") - Date.now());
  const parts = { days: d / 864e5, hours: d / 36e5 % 24, minutes: d / 6e4 % 60, seconds: d / 1e3 % 60 };
  for (const id in parts) $(id).textContent = String(Math.floor(parts[id])).padStart(2, "0");
  if (!d) $("countdownMessage").textContent = "Yangi yil muborak! 🎉";
  all("[data-zone]").forEach(c => c.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: c.dataset.zone }));
}
tick();
setInterval(tick, 1000);

/* Sovg‘alar va galereya */
all(".gift").forEach(g => g.onclick = () => toast(g.dataset.gift));
all(".photo").forEach(img => img.onclick = () => {
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;inset:0;z-index:5000;display:grid;place-items:center;background:rgba(0,0,0,.92);cursor:zoom-out;padding:20px";
  box.innerHTML = `<img src="${img.src}" style="max-width:95%;max-height:90vh;border:2px solid #ffd24a;border-radius:14px">`;
  box.onclick = () => box.remove();
  document.body.appendChild(box);
});

/* Tilaklar */
let wishes = [];
try { wishes = JSON.parse(localStorage.getItem("ice-magic-wishes")) || []; } catch {}
function showWishes() {
  $("wishList").innerHTML = "";
  wishes.slice(-12).reverse().forEach(w => {
    const d = document.createElement("div");
    d.className = "item";
    d.textContent = "❄ " + w;
    $("wishList").appendChild(d);
  });
}
showWishes();
$("wishButton").onclick = () => {
  const text = $("wishInput").value.trim();
  if (text.length < 3) return toast("Tilagingizni yozing.");
  wishes = [...wishes, text].slice(-50);
  try { localStorage.setItem("ice-magic-wishes", JSON.stringify(wishes)); } catch {}
  $("wishInput").value = "";
  showWishes();
  toast("Tilagingiz qo‘shildi! ✨");
};

/* Viktorina */
const quiz = [
  ["Yangi yil qaysi sanada boshlanadi?", ["1-yanvar", "1-mart", "1-sentabr"], 0],
  ["Qishda osmondan nima yog‘adi?", ["Gul", "Qor", "Barg"], 1],
  ["Archa nima bilan bezatiladi?", ["Idishlar", "Kitoblar", "O‘yinchoqlar"], 2]
];
let q = 0, score = 0, answered = false;
function showQuiz() {
  const [question, answers, right] = quiz[q];
  answered = false;
  $("question").textContent = question;
  $("next").textContent = "Keyingi savol";
  $("next").disabled = true;
  $("options").innerHTML = "";
  answers.forEach((a, i) => {
    const b = document.createElement("button");
    b.className = "item";
    b.textContent = a;
    b.onclick = () => {
      if (answered) return;
      answered = true;
      if (i === right) score++;
      b.classList.add(i === right ? "correct" : "wrong");
      $("options").children[right].classList.add("correct");
      $("next").disabled = false;
    };
    $("options").appendChild(b);
  });
}
$("next").onclick = () => {
  if (q === quiz.length) { q = 0; score = 0; return showQuiz(); }
  if (++q < quiz.length) return showQuiz();
  $("question").textContent = `Natija: ${score} / ${quiz.length} 🎉`;
  $("options").innerHTML = "";
  $("next").textContent = "Qayta boshlash";
};
showQuiz();

/* YouTube fon videosi: ovoz va pause/play */
let ytPlayer = null, ytReady = false, isMuted = true, isVideoPlaying = true;
window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player("playerHost", {
    videoId: "pH7U1jtAg64",
    playerVars: {
      autoplay: 1, mute: 1, loop: 1, playlist: "pH7U1jtAg64",
      controls: 0, playsinline: 1, rel: 0
    },
    events: {
      onReady: () => { ytReady = true; }
    }
  });
};

function syncTopButtons() {
  $("sound").textContent = isMuted ? "🔇 Ovoz" : "🔊 Ovoz";
  $("videoToggle").textContent = isVideoPlaying ? "⏸ Video" : "▶ Video";
}
syncTopButtons();

$("sound").onclick = () => {
  isMuted = !isMuted;
  if (ytReady && ytPlayer) {
    if (isMuted) ytPlayer.mute();
    else { ytPlayer.unMute(); ytPlayer.setVolume(80); }
  }
  syncTopButtons();
};

$("videoToggle").onclick = () => {
  isVideoPlaying = !isVideoPlaying;
  if (ytReady && ytPlayer) {
    if (isVideoPlaying) ytPlayer.playVideo();
    else ytPlayer.pauseVideo();
  }
  syncTopButtons();
};

/* Mahalliy audio */
let audio, loop;
function stopTune() {
  clearTimeout(loop);
  audio?.close();
  audio = null;
  $("tune").textContent = "▶ Bayram kuyini chalish";
}
function playNotes() {
  const N = { C: 523, D: 587, E: 659, F: 698, G: 784 };
  let t = audio.currentTime + 0.1;
  "E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2".split(" ").forEach(note => {
    const o = audio.createOscillator(), v = audio.createGain(), len = note.slice(1) * 0.28;
    o.type = "triangle";
    o.frequency.value = N[note[0]];
    v.gain.setValueAtTime(0.18, t);
    v.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(v).connect(audio.destination);
    o.start(t);
    o.stop(t + len);
    t += len;
  });
  loop = setTimeout(playNotes, (t - audio.currentTime + 0.5) * 1000);
}
$("tune").onclick = () => {
  if (audio) return stopTune();
  $("player").pause();
  audio = new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  playNotes();
  $("tune").textContent = "■ Kuyni to‘xtatish";
};
$("player").onplay = stopTune;
$("file").onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  $("player").src = URL.createObjectURL(file);
  $("fileName").textContent = "Tanlandi: " + file.name;
  $("player").play().catch(() => {});
};

/* Qorbobo va Qorqiz: 3D rasm + lokal zaxira */
const DUO_IMAGE_URL =
  "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-anEWMIqyMv732HiIXiTPiVZCywzaa0X6MjNSZfVN33o16VCTnISVuA6hKVdWjsiJe1GK73IKnRYPyAS8AJb7MHr562_ZgH1piS1XueqkXqOGKKYQhoK2VKAPvyqAVEhQZN7Dl-hgx5o/s1600/index.jpg";

function renderDuoCharacters() {
  const localFallback = "qorbobo-qorqiz.jpg";
  const applyImage = src => {
    all('[data-person="qorbobo"], [data-person="qorqiz"]').forEach(box => {
      const tag = box.querySelector(".role-tag");
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Qorbobo va Qorqiz 3D rasmi";
      box.replaceChildren(img);
      if (tag) box.appendChild(tag);
    });
  };

  const probe = new Image();
  probe.referrerPolicy = "no-referrer";
  probe.onload = () => applyImage(DUO_IMAGE_URL);
  probe.onerror = () => applyImage(localFallback);
  probe.src = DUO_IMAGE_URL;
}
renderDuoCharacters();

/* 3D Archa */
async function trees() {
  const T = await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
  const scene = new T.Scene(), tree = new T.Group();

  const sun = new T.DirectionalLight(0xfff4d6, 2.2);
  sun.position.set(5, 8, 6);
  const rim = new T.DirectionalLight(0x88ccff, 1.1);
  rim.position.set(-5, 4, -4);
  scene.add(tree, sun, rim, new T.HemisphereLight(0xcfe8ff, 0x1e3528, 1.5));

  const mat = (c, rough = 0.55, metal = 0) =>
    new T.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal });
  const add = (geo, m, x, y, z) => {
    const mesh = new T.Mesh(geo, m);
    mesh.position.set(x, y, z);
    tree.add(mesh);
    return mesh;
  };

  add(new T.CylinderGeometry(0.24, 0.34, 1.1, 16), mat(0x52311d, 0.9), 0, 0.5, 0);
  add(new T.CylinderGeometry(2.6, 2.85, 0.22, 48), mat(0xf4fbff, 0.8), 0, -0.1, 0);

  const radius = y => 1.95 * (1 - (y - 0.75) / 4.25) * (1.18 - 0.18 * ((y * 1.9) % 1));
  const leaf = new T.ConeGeometry(0.085, 0.54, 5);
  const greens = [0x0b4a34, 0x115e43, 0x177050, 0x1f825e].map(c => mat(c, 0.75));
  const up = new T.Vector3(0, 1, 0);
  for (let i = 0; i < 2800; i++) {
    const y = 0.75 + 4.2 * (1 - Math.sqrt(Math.random()));
    const a = Math.random() * Math.PI * 2;
    const r = radius(y) * (0.45 + Math.random() * 0.58);
    const m = add(leaf, greens[i % greens.length], Math.cos(a) * r, y, Math.sin(a) * r);
    m.quaternion.setFromUnitVectors(up, new T.Vector3(Math.cos(a), -0.32, Math.sin(a)).normalize());
  }

  const ballColors = [
    mat(0xe0203a, 0.15, 0.8),
    mat(0xffc938, 0.15, 0.9),
    mat(0x2890e8, 0.15, 0.8),
    mat(0xf5f5f5, 0.18, 0.7)
  ];
  const ball = new T.SphereGeometry(0.115, 20, 16);
  for (let i = 0; i < 64; i++) {
    const y = 0.95 + i * 0.056;
    const a = i * 2.399;
    const r = radius(y) + 0.06;
    add(ball, ballColors[i % ballColors.length], Math.cos(a) * r, y, Math.sin(a) * r);
  }

  const lampColors = [0xffea75, 0xff4d6d, 0x4cc9f0, 0x72efdd];
  const lampMats = lampColors.map(c => {
    const m = mat(c, 0.2);
    m.emissive.set(c);
    m.emissiveIntensity = 1.6;
    return m;
  });
  const bulb = new T.SphereGeometry(0.048, 10, 8);
  for (let i = 0; i < 180; i++) {
    const y = 0.88 + i * 0.0215;
    const a = i * 0.31;
    const r = radius(y) + 0.1;
    add(bulb, lampMats[i % lampMats.length], Math.cos(a) * r, y, Math.sin(a) * r);
  }

  const starMat = mat(0xffd24a, 0.2, 0.9);
  starMat.emissive.set(0xffb703);
  add(new T.OctahedronGeometry(0.38, 0), starMat, 0, 5.15, 0);

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function view(canvas, zoom) {
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
    const s = { angle: 0, height: 3.6, dist: 11.2, drag: null, width: 0, tall: 0 };
    canvas.onpointerdown = e => { s.drag = e; canvas.setPointerCapture(e.pointerId); };
    canvas.onpointermove = e => {
      if (!s.drag) return;
      s.angle += (e.clientX - s.drag.clientX) * 0.01;
      s.height = clamp(s.height + (e.clientY - s.drag.clientY) * 0.03, 1.8, 9);
      s.drag = e;
    };
    canvas.onpointerup = canvas.onpointercancel = () => s.drag = null;
    if (zoom) canvas.addEventListener("wheel", e => {
      e.preventDefault();
      s.dist = clamp(s.dist + e.deltaY * 0.008, 6, 18);
    }, { passive: false });
    s.draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (w !== s.width || h !== s.tall) {
        s.width = w; s.tall = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      tree.rotation.y = s.angle;
      camera.position.set(0, s.height, s.dist * Math.max(1, 0.95 / camera.aspect));
      camera.lookAt(0, 2.55, 0);
      renderer.render(scene, camera);
    };
    return s;
  }

  const hero = view($("heroTree"), false), main = view($("mainTree"), true);
  let spin = true, lights = true;
  const labels = () => {
    $("spin").textContent = spin ? "Ⅱ Aylanishni to‘xtatish" : "▶ Aylantirish";
    $("lights").textContent = lights ? "✧ Chiroqlarni o‘chirish" : "✦ Chiroqlarni yoqish";
  };
  $("spin").onclick = () => { spin = !spin; labels(); };
  $("lights").onclick = () => { lights = !lights; labels(); };
  $("reset").onclick = () => {
    Object.assign(main, { angle: 0, height: 3.6, dist: 11.2 });
    spin = lights = true;
    labels();
  };
  $("full").onclick = () => document.fullscreenElement ? document.exitFullscreen() : $("stage").requestFullscreen?.();

  function frame(time) {
    requestAnimationFrame(frame);
    lampMats.forEach((m, idx) => {
      m.emissiveIntensity = lights ? 1.2 + Math.sin(time / 280 + idx * 1.6) * 0.8 : 0;
    });
    starMat.emissiveIntensity = lights ? 1.3 + Math.sin(time / 400) * 0.4 : 0.2;
    if (!hero.drag) hero.angle += 0.007;
    if (spin && !main.drag) main.angle += $("speed").value / 4000;
    hero.draw();
    main.draw();
  }
  requestAnimationFrame(frame);
}
trees().catch(() => $("treeMessage").textContent = "3D archa yuklanmadi. Internetni tekshiring.");
