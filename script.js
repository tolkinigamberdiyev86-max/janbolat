"use strict";
(() => {
const $ = id => document.getElementById(id);
const all = s => document.querySelectorAll(s);
const on = (el, ev, fn, o) => el && el.addEventListener(ev, fn, o);

/* Yuklanish oynasi va xabarlar */
setTimeout(() => $("loader")?.classList.add("hidden"), 900);
let toastTimer;
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 3000);
}

/* Menyu */
const menu = $("menuButton"), nav = $("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.textContent = open ? "✕" : "☰";
}
on(menu, "click", e => { e.stopPropagation(); setMenu(!nav.classList.contains("open")); });
on(document, "click", e => { if (!nav.contains(e.target)) setMenu(false); });
all("#nav a").forEach(a => on(a, "click", () => setMenu(false)));

/* Aylantirish chizig‘i */
function scrolled() {
  const h = document.documentElement.scrollHeight - innerHeight;
  $("scrollProgress").style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
  $("header").classList.toggle("scrolled", scrollY > 30);
}
on(window, "scroll", scrolled, { passive: true });
scrolled();

/* Qor */
for (let i = 0; i < (innerWidth < 600 ? 35 : 75); i++) {
  const f = document.createElement("span");
  f.className = "snowflake";
  f.textContent = i % 2 ? "❄" : "•";
  f.style.cssText = `left:${Math.random() * 100}%;font-size:${7 + Math.random() * 12}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
  f.style.setProperty("--drift", `${Math.random() * 120 - 60}px`);
  $("snowLayer").appendChild(f);
}
on($("snowButton"), "click", () => {
  const off = $("snowLayer").style.display !== "none";
  $("snowLayer").style.display = off ? "none" : "block";
  $("snowButton").textContent = off ? "Qorni qayta yoqish ❄" : "Qorni to‘xtatish ✨";
});

/* Paydo bo‘lish effekti */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) x.target.classList.add("visible");
  }), { threshold: 0.1 });
  all(".reveal").forEach(el => io.observe(el));
} else all(".reveal").forEach(el => el.classList.add("visible"));

/* Hisoblagich va dunyo soatlari */
function tick() {
  const d = Math.max(0, new Date("2027-01-01T00:00:00+05:00") - Date.now());
  const parts = { days: d / 864e5, hours: d / 36e5 % 24, minutes: d / 6e4 % 60, seconds: d / 1e3 % 60 };
  for (const id in parts) $(id).textContent = String(Math.floor(parts[id])).padStart(2, "0");
  if (!d) $("countdownMessage").textContent = "Yangi yil muborak! 🎉";
  all("[data-timezone]").forEach(c => c.textContent =
    new Date().toLocaleTimeString("en-GB", { timeZone: c.dataset.timezone }));
}
tick();
setInterval(tick, 1000);

/* Mavzu va sovg‘alar */
on($("themeButton"), "click", () => {
  const dark = document.body.classList.toggle("dark-theme");
  $("themeButton").textContent = dark ? "☀" : "◐";
});
all(".gift-card").forEach(g => on(g, "click", () => toast(g.dataset.gift)));

/* Tilaklar */
let wishes = [];
try { wishes = JSON.parse(localStorage.getItem("ice-magic-wishes")) || []; } catch {}
function showWishes() {
  $("wishList").innerHTML = "";
  wishes.slice(-12).reverse().forEach(w => {
    const d = document.createElement("div");
    d.className = "wish-item";
    d.textContent = "❄ " + w;
    $("wishList").appendChild(d);
  });
}
showWishes();
on($("wishButton"), "click", () => {
  const text = $("wishInput").value.trim();
  if (text.length < 3) { $("wishMessage").textContent = "Tilagingizni yozing."; return; }
  wishes = [...wishes, text].slice(-50);
  try { localStorage.setItem("ice-magic-wishes", JSON.stringify(wishes)); } catch {}
  $("wishInput").value = "";
  $("wishMessage").textContent = "Tilagingiz qo‘shildi! ✨";
  showWishes();
});

/* Viktorina */
const quiz = [
  ["Yangi yil qaysi sanada boshlanadi?", ["1-yanvar", "1-mart", "1-sentabr"], 0],
  ["Qishda osmondan nima yog‘adi?", ["Gul", "Qor", "Barg"], 1],
  ["Archa nima bilan bezatiladi?", ["Idishlar", "Kitoblar", "O‘yinchoqlar"], 2]
];
let q = 0, score = 0;
function showQuiz() {
  const [question, answers, right] = quiz[q];
  $("quizNumber").textContent = `${q + 1}-savol / ${quiz.length}`;
  $("quizQuestion").textContent = question;
  $("quizResult").textContent = "";
  $("quizNext").textContent = "Keyingi savol";
  $("quizNext").disabled = true;
  $("quizOptions").innerHTML = "";
  answers.forEach((a, i) => {
    const b = document.createElement("button");
    b.className = "quiz-option";
    b.textContent = a;
    b.onclick = () => {
      if (!$("quizNext").disabled) return;
      if (i === right) score++;
      b.classList.add(i === right ? "correct" : "wrong");
      $("quizResult").textContent = i === right ? "To‘g‘ri! ✨" : "To‘g‘ri javob: " + answers[right];
      $("quizNext").disabled = false;
    };
    $("quizOptions").appendChild(b);
  });
}
on($("quizNext"), "click", () => {
  if (q === quiz.length) { q = 0; score = 0; showQuiz(); return; }
  if (++q < quiz.length) { showQuiz(); return; }
  $("quizQuestion").textContent = `Natija: ${score} / ${quiz.length}`;
  $("quizNumber").textContent = "YAKUN";
  $("quizOptions").innerHTML = $("quizResult").textContent = "";
  $("quizNext").textContent = "Qayta boshlash";
});
showQuiz();

/* Galereya */
all(".gallery-item").forEach(img => on(img, "click", () => {
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;inset:0;z-index:5000;display:grid;place-items:center;background:rgba(5,25,40,.92)";
  box.innerHTML = `<img src="${img.src}" style="max-width:95%;max-height:90vh">`;
  box.onclick = () => box.remove();
  document.body.appendChild(box);
}));

/* Musiqa */
const player = $("newYearAudio"), card = document.querySelector(".music-card");
const tune = document.createElement("button");
tune.className = "primary-button";
tune.textContent = "▶ Bayram kuyini chalish";
card.insertBefore(tune, card.querySelector(".file-button"));
let audio, loop;
function stopTune() {
  clearTimeout(loop);
  audio?.close();
  audio = null;
  tune.textContent = "▶ Bayram kuyini chalish";
}
function playTune() {
  const N = { C: 523, D: 587, E: 659, F: 698, G: 784 };
  let t = audio.currentTime + 0.1;
  "E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2"
    .split(" ").forEach(note => {
      const o = audio.createOscillator(), v = audio.createGain(), len = note.slice(1) * 0.28;
      o.type = "triangle";
      o.frequency.value = N[note[0]];
      v.gain.setValueAtTime(0.2, t);
      v.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(v).connect(audio.destination);
      o.start(t);
      o.stop(t + len);
      t += len;
    });
  loop = setTimeout(playTune, (t - audio.currentTime + 0.5) * 1000);
}
tune.onclick = () => {
  if (audio) return stopTune();
  player.pause();
  muteVideo();
  audio = new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  playTune();
  tune.textContent = "■ Kuyni to‘xtatish";
};
on(player, "play", () => { stopTune(); muteVideo(); });
on($("audioFileInput"), "change", e => {
  const file = e.target.files[0];
  if (!file) return;
  stopTune();
  player.src = URL.createObjectURL(file);
  $("audioFileName").textContent = "Tanlandi: " + file.name;
  player.play().catch(() => {});
});

/* Video fon, ovoz tugmasi, Qorbobo va Qorqiz */
let muteVideo = () => {};
function videoFon() {
  const VIDEO_ID = "pH7U1jtAg64";
  const TOLDIRISH = true; // false bo‘lsa, video kesilmasdan o‘rtada ko‘rinadi
  const hero = document.querySelector(".hero");

  const style = document.createElement("style");
  style.textContent = `
    .hero{padding-top:180px}
    .hero-video,.hero-shade{position:absolute;inset:0;width:100%;height:100%}
    .hero-video{overflow:hidden;container-type:size;pointer-events:none}
    .hero-video iframe{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:0}
    .hero-shade{background:linear-gradient(90deg,rgba(90,5,15,.8),rgba(90,5,15,.3))}
    .hero-decoration{z-index:2}
    .sound-button{position:absolute;z-index:3;right:20px;bottom:55px}
    .greeting{position:absolute;z-index:2;left:48%;bottom:70px;text-align:center}
    .greeting p{padding:10px 18px;border-radius:18px;background:#fff8ea;color:#8c0d1a;font-weight:800}
    .greeting span{display:inline-block;font-size:90px;animation:hello 1.6s ease-in-out infinite}
    .greeting span+span{animation-delay:.8s}
    @keyframes hello{50%{transform:translateY(-12px) rotate(5deg)}}
    @media(max-width:850px){.greeting,.sound-button{position:relative;left:0;right:0;bottom:0;margin-top:25px}}
  `;
  document.head.appendChild(style);

  const video = document.createElement("div");
  video.className = "hero-video";
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&playsinline=1&rel=0&enablejsapi=1`;
  frame.allow = "autoplay; encrypted-media";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.title = "Yangi yil videosi";
  frame.style.width = TOLDIRISH ? "max(100cqw, 56.25cqh)" : "56.25cqh";
  frame.style.height = TOLDIRISH ? "max(100cqh, 177.78cqw)" : "100cqh";
  video.appendChild(frame);

  const shade = document.createElement("div");
  shade.className = "hero-shade";
  hero.prepend(video, shade);

  const greeting = document.createElement("div");
  greeting.className = "greeting";
  greeting.innerHTML = "<p>Yangi yil muborak! 🎉</p><span title='Qorbobo'>🎅</span><span title='Qorqiz'>👸</span>";
  hero.appendChild(greeting);

  const button = document.createElement("button");
  button.className = "control-button sound-button";
  hero.appendChild(button);
  const send = (func, args = []) =>
    frame.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  let sound = false;
  const label = () => button.textContent = sound ? "🔊 Ovozni o‘chirish" : "🔇 Ovozni yoqish";
  label();
  muteVideo = () => {
    if (!sound) return;
    sound = false;
    send("mute");
    label();
  };
  button.onclick = () => {
    if (sound) return muteVideo();
    stopTune();
    player.pause();
    sound = true;
    send("unMute");
    send("setVolume", [80]);
    send("playVideo");
    label();
  };
}
videoFon();

/* 3D archalar */
async function tree3d() {
  const T = await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
  const scene = new T.Scene(), tree = new T.Group();
  const sun = new T.DirectionalLight(0xffffff, 2);
  sun.position.set(4, 7, 5);
  scene.add(tree, sun, new T.HemisphereLight(0xffffff, 0x35607a, 2));
  const mat = c => new T.MeshStandardMaterial({ color: c, roughness: 0.5 });
  const add = (geo, m, x, y, z) => {
    const mesh = new T.Mesh(geo, m);
    mesh.position.set(x, y, z);
    tree.add(mesh);
    return mesh;
  };
  add(new T.CylinderGeometry(0.25, 0.3, 1, 16), mat(0x6b4128), 0, 0.5, 0);
  add(new T.CylinderGeometry(2.5, 2.7, 0.2, 48), mat(0xf4fbff), 0, -0.1, 0);
  const radius = y => 1.85 * (1 - (y - 0.8) / 4.1) * (1.16 - 0.16 * (y * 1.7 % 1));
  const leaf = new T.ConeGeometry(0.075, 0.48, 5);
  const greens = [0x0f5b45, 0x176e52, 0x228060].map(mat);
  const up = new T.Vector3(0, 1, 0);
  for (let i = 0; i < 1800; i++) {
    const y = 0.8 + 4 * (1 - Math.sqrt(Math.random())), a = Math.random() * 6.283;
    const r = radius(y) * (0.55 + Math.random() * 0.45);
    add(leaf, greens[i % 3], Math.cos(a) * r, y, Math.sin(a) * r)
      .quaternion.setFromUnitVectors(up, new T.Vector3(Math.cos(a), -0.25, Math.sin(a)).normalize());
  }
  const colors = [0xd9273f, 0xf2b632, 0x2f8fd8].map(mat);
  const ball = new T.SphereGeometry(0.12, 16, 12);
  for (let i = 0; i < 50; i++) {
    const y = 1 + i * 0.066, a = i * 2.4, r = radius(y) + 0.08;
    add(ball, colors[i % 3], Math.cos(a) * r, y, Math.sin(a) * r);
  }
  const lamp = mat(0xffe27a);
  lamp.emissive.set(0xffc930);
  const bulb = new T.SphereGeometry(0.05, 8, 6);
  for (let i = 0; i < 150; i++) {
    const y = 0.95 + i * 0.024, a = i * 0.27, r = radius(y) + 0.12;
    add(bulb, lamp, Math.cos(a) * r, y, Math.sin(a) * r);
  }
  add(new T.OctahedronGeometry(0.35), lamp, 0, 5.05, 0);
  for (let i = 0; i < 6; i++)
    add(new T.BoxGeometry(0.4, 0.4, 0.4), colors[i % 3], Math.cos(i) * 2, 0.2, Math.sin(i) * 2);

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function view(canvas, box, zoom) {
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
    const s = { angle: 0, height: 3.8, dist: 11, drag: null, width: 0, tall: 0 };
    on(canvas, "pointerdown", e => { s.drag = e; canvas.setPointerCapture(e.pointerId); });
    on(canvas, "pointermove", e => {
      if (!s.drag || e.pointerId !== s.drag.pointerId) return;
      s.angle += (e.clientX - s.drag.clientX) * 0.01;
      s.height = clamp(s.height + (e.clientY - s.drag.clientY) * 0.03, 2, 9);
      s.drag = e;
    });
    ["pointerup", "pointercancel"].forEach(n => on(canvas, n, () => s.drag = null));
    if (zoom) on(canvas, "wheel", e => {
      e.preventDefault();
      s.dist = clamp(s.dist + e.deltaY * 0.008, 6, 18);
    }, { passive: false });
    s.draw = () => {
      const w = box.clientWidth, h = box.clientHeight;
      if (w !== s.width || h !== s.tall) {
        s.width = w; s.tall = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      tree.rotation.y = s.angle;
      camera.position.set(0, s.height, s.dist * Math.max(1, 0.95 / camera.aspect));
      camera.lookAt(0, 2.5, 0);
      renderer.render(scene, camera);
    };
    return s;
  }

  const heroBox = document.querySelector(".hero-decoration");
  const heroCanvas = document.createElement("canvas");
  heroCanvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab";
  heroBox.querySelector(".hero-tree").remove();
  heroBox.appendChild(heroCanvas);
  const hero = view(heroCanvas, heroBox, false);

  const stage = $("treeStage");
  const main = view($("tree3DCanvas"), stage, true);
  $("treeFallback").style.display = "none";
  let spin = true, lights = true;
  const spinText = () => $("treeRotateButton").textContent = spin ? "Ⅱ Aylanishni to‘xtatish" : "▶ Aylantirish";
  const lightText = () => $("treeLightsButton").textContent = lights ? "✧ Chiroqlarni o‘chirish" : "✦ Chiroqlarni yoqish";
  on($("treeRotateButton"), "click", () => { spin = !spin; spinText(); });
  on($("treeLightsButton"), "click", () => { lights = !lights; lightText(); });
  on($("treeResetButton"), "click", () => {
    Object.assign(main, { angle: 0, height: 3.8, dist: 11 });
    spin = lights = true;
    spinText(); lightText();
  });
  on($("treeFullscreenButton"), "click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else stage.requestFullscreen?.();
  });

  function frame(time) {
    requestAnimationFrame(frame);
    lamp.emissiveIntensity = lights ? 1.5 + Math.sin(time / 300) : 0;
    if (!hero.drag) hero.angle += 0.008;
    if (spin && !main.drag) main.angle += $("treeSpeed").value / 4000;
    hero.draw();
    main.draw();
  }
  requestAnimationFrame(frame);
}
tree3d().catch(e => {
  console.error(e);
  $("treeMessage").textContent = "3D archa yuklanmadi. Internetni tekshiring.";
});
})();