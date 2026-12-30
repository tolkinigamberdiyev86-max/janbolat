"use strict";
const $ = id => document.getElementById(id);
const all = s => document.querySelectorAll(s);

setTimeout(() => $("loader").classList.add("hidden"), 900);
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
for (let i = 0; i < 60; i++) {
  const f = document.createElement("span");
  f.textContent = i % 2 ? "❄" : "•";
  f.style.cssText = `left:${Math.random() * 100}%;font-size:${7 + Math.random() * 12}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
  $("snow").appendChild(f);
}
$("snowButton").onclick = () => {
  const off = $("snow").style.display !== "none";
  $("snow").style.display = off ? "none" : "block";
  $("snowButton").textContent = off ? "Qorni yoqish ❄" : "Qorni to‘xtatish ✨";
};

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
  box.style.cssText = "position:fixed;inset:0;z-index:5000;display:grid;place-items:center;background:rgba(0,0,0,.9)";
  box.innerHTML = `<img src="${img.src}" style="max-width:95%;max-height:90vh">`;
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
  $("question").textContent = `Natija: ${score} / ${quiz.length}`;
  $("options").innerHTML = "";
  $("next").textContent = "Qayta boshlash";
};
showQuiz();

/* Musiqa va video ovozi */
let audio, loop, videoSound = false;
function video(func, args = []) {
  $("video").contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*");
}
function setVideoSound(value) {
  videoSound = value;
  video(value ? "unMute" : "mute");
  if (value) { video("setVolume", [80]); video("playVideo"); }
  $("sound").textContent = value ? "🔊 Ovozni o‘chirish" : "🔇 Ovozni yoqish";
}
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
    v.gain.setValueAtTime(0.2, t);
    v.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(v).connect(audio.destination);
    o.start(t);
    o.stop(t + len);
    t += len;
  });
  loop = setTimeout(playNotes, (t - audio.currentTime + 0.5) * 1000);
}
function startTune() {
  if (audio) return;
  $("player").pause();
  setVideoSound(false);
  audio = new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  playNotes();
  $("tune").textContent = "■ Kuyni to‘xtatish";
}
$("tune").onclick = () => audio ? stopTune() : startTune();
$("sound").onclick = () => {
  if (!videoSound) { stopTune(); $("player").pause(); }
  setVideoSound(!videoSound);
};
$("player").onplay = () => { stopTune(); setVideoSound(false); };
$("file").onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  $("player").src = URL.createObjectURL(file);
  $("fileName").textContent = "Tanlandi: " + file.name;
  $("player").play().catch(() => {});
};
document.addEventListener("click", e => {
  if (!e.target.closest("#music, #sound")) startTune();
}, { once: true });

/* Qorbobo va Qorqiz: chizilgan rasmlar */
const face = `<circle cx="50" cy="42" r="17" fill="#ffd9bd"/><circle cx="44" cy="40" r="2.2" fill="#24324a"/><circle cx="56" cy="40" r="2.2" fill="#24324a"/><circle cx="39" cy="47" r="3.5" fill="#ff9a9a"/><circle cx="61" cy="47" r="3.5" fill="#ff9a9a"/>`;
const people = {
  qorbobo: `<rect x="84" y="30" width="5" height="96" rx="2" fill="#b8860b"/><circle cx="86.5" cy="26" r="8" fill="#bfefff"/>
    <path d="M27 62Q50 52 73 62L84 122H16Z" fill="#c4121f"/><path d="M14 118H86V127H14ZM45 66H55V122H45Z" fill="#fff"/>${face}
    <path d="M32 47Q50 56 68 47Q72 76 50 94Q28 76 32 47Z" fill="#fff"/><path d="M30 32Q33 4 55 7Q70 10 71 32Z" fill="#c4121f"/>
    <rect x="28" y="28" width="45" height="9" rx="4.5" fill="#fff"/><circle cx="80" cy="76" r="7" fill="#1d7a4c"/>`,
  qorqiz: `<path d="M30 34Q24 70 30 96L40 92L38 45M70 34Q76 70 70 96L60 92L62 45" fill="#f3c34f"/>
    <path d="M33 60Q50 54 67 60L86 122H14Z" fill="#4aaee8"/><path d="M12 118H88V127H12ZM46 62H54L58 122H42Z" fill="#fff"/>${face}
    <path d="M43 50Q50 56 57 50" fill="none" stroke="#c4455a" stroke-width="2"/><path d="M32 40Q34 22 50 23Q66 22 68 40Q58 28 50 31Q40 29 32 40" fill="#f3c34f"/>
    <path d="M30 27L33 8L42 18L50 3L58 18L67 8L70 27Q50 20 30 27" fill="#bfefff" stroke="#fff"/>`
};
all("[data-person]").forEach(el => el.innerHTML =
  `<svg viewBox="0 0 100 130" width="100%" height="100%">${people[el.dataset.person]}</svg>`);

/* O‘z rasmlaringiz: qorbobo.png va qorqiz.png bo‘lsa, shular chiqadi */
["qorbobo", "qorqiz"].forEach(name => {
  const img = new Image();
  img.onload = () => all(`[data-person="${name}"]`).forEach(box => {
    const copy = img.cloneNode();
    copy.style.cssText = "width:100%;height:100%;object-fit:contain";
    box.replaceChildren(copy);
  });
  img.src = name + ".png";
});

/* 3D archalar */
async function trees() {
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
  function view(canvas, zoom) {
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
    const s = { angle: 0, height: 3.8, dist: 11, drag: null, width: 0, tall: 0 };
    canvas.onpointerdown = e => { s.drag = e; canvas.setPointerCapture(e.pointerId); };
    canvas.onpointermove = e => {
      if (!s.drag) return;
      s.angle += (e.clientX - s.drag.clientX) * 0.01;
      s.height = clamp(s.height + (e.clientY - s.drag.clientY) * 0.03, 2, 9);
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
      camera.lookAt(0, 2.5, 0);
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
    Object.assign(main, { angle: 0, height: 3.8, dist: 11 });
    spin = lights = true;
    labels();
  };
  $("full").onclick = () => document.fullscreenElement ? document.exitFullscreen() : $("stage").requestFullscreen?.();

  function frame(time) {
    requestAnimationFrame(frame);
    lamp.emissiveIntensity = lights ? 1.5 + Math.sin(time / 300) : 0;
    if (!hero.drag) hero.angle += 0.008;
    if (spin && !main.drag) main.angle += $("speed").value / 4000;
    hero.draw();
    main.draw();
  }
  requestAnimationFrame(frame);
}
trees().catch(() => $("treeMessage").textContent = "3D archa yuklanmadi. Internetni tekshiring.");
