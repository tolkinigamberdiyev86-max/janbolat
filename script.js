
"use strict";

/* ==========================================
   N.YEAR — 2027
   36 000 ta archa shoxi + katta oltin yulduz
========================================== */

const $ = (selector) => document.querySelector(selector);

const toast = (message) => {
  const element = $("#toast");
  if (!element) return;
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => element.classList.remove("show"), 2600);
};

/* MENU */
$("#menuButton")?.addEventListener("click", () => {
  $("#nav")?.classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach((link) => {
  link.addEventListener("click", () => $("#nav")?.classList.remove("open"));
});

/* COUNTDOWN */
function updateCountdown() {
  const target = new Date("2027-01-01T00:00:00+05:00").getTime();
  const difference = Math.max(0, target - Date.now());

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  $("#countDays").textContent = String(days).padStart(2, "0");
  $("#countHours").textContent = String(hours).padStart(2, "0");
  $("#countMinutes").textContent = String(minutes).padStart(2, "0");
  $("#countSeconds").textContent = String(seconds).padStart(2, "0");

  if (difference === 0) {
    $("#countdownMessage").textContent = "Yangi 2027-yil muborak! ✨";
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* SNOW */
(function createSnow() {
  const canvas = $("#snowCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let flakes = [];

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const amount = Math.min(160, Math.floor(width / 7));

    flakes = Array.from({ length: amount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.5 + .5,
      speed: Math.random() * 1.1 + .4,
      drift: Math.random() * .7 - .35,
      alpha: Math.random() * .55 + .25
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (const flake of flakes) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${flake.alpha})`;
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();

      flake.y += flake.speed;
      flake.x += flake.drift;

      if (flake.y > height + 5) {
        flake.y = -5;
        flake.x = Math.random() * width;
      }

      if (flake.x < -5) flake.x = width + 5;
      if (flake.x > width + 5) flake.x = -5;
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

/* ==========================================
   THREE.JS — 3D CHRISTMAS TREE
========================================== */

function start3D() {
  if (!window.THREE) {
    toast("3D kutubxona yuklanmadi. Internetni tekshiring.");
    const loading = $("#treeLoading");
    if (loading) loading.textContent = "3D kutubxona yuklanmadi.";
    return;
  }

  const THREE = window.THREE;
  const canvasA = $("#heroTreeCanvas");
  const canvasB = $("#hero3DCanvas");

  if (!canvasA || !canvasB) return;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 4.2, 13.5);
  camera.lookAt(0, 3.3, 0);

  scene.add(new THREE.AmbientLight(0xffffff, 1.45));

  const warmLight = new THREE.PointLight(0xffd38a, 2.8, 22);
  warmLight.position.set(-4, 7, 5);
  scene.add(warmLight);

  const coolLight = new THREE.PointLight(0xa8dfff, 1.5, 20);
  coolLight.position.set(5, 4, -4);
  scene.add(coolLight);

  const frontLight = new THREE.DirectionalLight(0xffffff, 2.1);
  frontLight.position.set(3, 8, 7);
  scene.add(frontLight);

  const tree = new THREE.Group();
  scene.add(tree);

  /* TREE TRUNK */
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(.22, .34, 2.2, 18),
    new THREE.MeshStandardMaterial({
      color: 0x59351d,
      roughness: 1
    })
  );

  trunk.position.y = 1.05;
  tree.add(trunk);

  /* 36 000 BRANCH ELEMENTS */
  const branchCount = 36000;

  const needleGeometry = new THREE.ConeGeometry(.035, .42, 5);
  needleGeometry.translate(0, .19, 0);

  const needleMaterial = new THREE.MeshStandardMaterial({
    color: 0x174b32,
    roughness: .88,
    metalness: 0
  });

  const needles = new THREE.InstancedMesh(
    needleGeometry,
    needleMaterial,
    branchCount
  );

  const dummy = new THREE.Object3D();

  const greenColors = [
    new THREE.Color(0x0b3a27),
    new THREE.Color(0x145333),
    new THREE.Color(0x1c633b),
    new THREE.Color(0x276b43),
    new THREE.Color(0x0d452d)
  ];

  for (let i = 0; i < branchCount; i++) {
    const heightRatio = Math.random();
    const y = .65 + heightRatio * 6.3;
    const radius = (1 - heightRatio) * 2.45 + .08;
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.sqrt(Math.random()) * radius;

    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;

    dummy.position.set(x, y, z);

    dummy.rotation.set(
      (Math.random() - .5) * .7,
      angle,
      (Math.random() - .5) * .6
    );

    const scale = .65 + Math.random() * .9;
    dummy.scale.set(scale, scale, scale);
    dummy.updateMatrix();

    needles.setMatrixAt(i, dummy.matrix);
    needles.setColorAt(
      i,
      greenColors[Math.floor(Math.random() * greenColors.length)]
    );
  }

  needles.instanceMatrix.needsUpdate = true;
  tree.add(needles);

  /* TREE LAYERS */
  for (let layer = 0; layer < 9; layer++) {
    const y = .9 + layer * .67;
    const radius = 2.25 * (1 - layer / 9.5);

    const branch = new THREE.Mesh(
      new THREE.ConeGeometry(radius, 1.55, 12, 1, true),
      new THREE.MeshStandardMaterial({
        color: layer % 2 ? 0x155235 : 0x0d442d,
        side: THREE.DoubleSide,
        roughness: .95
      })
    );

    branch.position.y = y;
    branch.rotation.y = layer * .35;
    tree.add(branch);
  }

  /* CHRISTMAS ORNAMENTS */
  const ornamentColors = [
    0xc51d35,
    0xf5d58b,
    0xe9edf0,
    0x246c91
  ];

  const ornamentMaterial = ornamentColors.map(color =>
    new THREE.MeshStandardMaterial({
      color,
      metalness: .65,
      roughness: .22
    })
  );

  const ornamentGeometry = new THREE.SphereGeometry(.105, 18, 18);

  for (let i = 0; i < 115; i++) {
    const y = 1.1 + Math.random() * 5.7;
    const radius = (1 - (y - .65) / 7) * 2.3;
    const angle = Math.random() * Math.PI * 2;

    const ball = new THREE.Mesh(
      ornamentGeometry,
      ornamentMaterial[i % ornamentMaterial.length]
    );

    ball.position.set(
      Math.cos(angle) * radius,
      y,
      Math.sin(angle) * radius
    );

    tree.add(ball);
  }

  /* GLOWING LIGHTS */
  const bulbs = [];

  const bulbGeometry = new THREE.SphereGeometry(.055, 10, 10);

  const bulbColors = [
    0xffd36b,
    0xfff4cf,
    0x8de6ff,
    0xff637d
  ];

  for (let i = 0; i < 240; i++) {
    const y = .85 + Math.random() * 6.1;
    const radius = (1 - (y - .65) / 7) * 2.35;
    const angle = i * 2.399;

    const bulbMaterial = new THREE.MeshBasicMaterial({
      color: bulbColors[i % bulbColors.length]
    });

    const bulb = new THREE.Mesh(bulbGeometry, bulbMaterial);

    bulb.position.set(
      Math.cos(angle) * radius,
      y,
      Math.sin(angle) * radius
    );

    tree.add(bulb);
    bulbs.push(bulb);
  }

  /* ==========================================
     EXTRA LARGE GOLDEN STAR
  ========================================== */

  const star = new THREE.Group();

  const starShape = new THREE.Shape();

  for (let i = 0; i < 10; i++) {
    const angle = Math.PI / 2 + i * Math.PI / 5;

    /* OLD SIZE: .48 / .21
       NEW SIZE: .85 / .38 */
    const radius = i % 2 === 0 ? .85 : .38;

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (i === 0) {
      starShape.moveTo(x, y);
    } else {
      starShape.lineTo(x, y);
    }
  }

  starShape.closePath();

  const starMaterial = new THREE.MeshStandardMaterial({
    color: 0xffd45e,
    emissive: 0xffa900,
    emissiveIntensity: 1.25,
    metalness: .85,
    roughness: .16
  });

  const starMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape, {
      depth: .2,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: .055,
      bevelThickness: .055,
      curveSegments: 12
    }),
    starMaterial
  );

  star.add(starMesh);

  /* STAR POSITION AND SCALE */
  star.position.set(0, 7.85, 0);
  star.scale.set(1.5, 1.5, 1.5);

  tree.add(star);

  /* STAR HALO */
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(.95, 24, 24),
    new THREE.MeshBasicMaterial({
      color: 0xffd36b,
      transparent: true,
      opacity: .12,
      side: THREE.BackSide
    })
  );

  star.add(halo);

  /* TREE GROUND */
  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(2.7, 2.9, .18, 48),
    new THREE.MeshStandardMaterial({
      color: 0xe8f5f8,
      roughness: .85
    })
  );

  ground.position.y = -.08;
  tree.add(ground);

  /* TWO CANVASES, ONE SHARED TREE MODEL */
  const renderers = [canvasA, canvasB].map(canvas => {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.7)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    return { renderer, canvas };
  });

  function resizeRenderer(item) {
    const width = Math.max(1, item.canvas.clientWidth);
    const height = Math.max(1, item.canvas.clientHeight);

    item.renderer.setSize(width, height, false);
  }

  function resizeAll() {
    renderers.forEach(resizeRenderer);

    const rect = canvasB.getBoundingClientRect();

    camera.aspect = Math.max(1, rect.width) /
                    Math.max(1, rect.height);

    camera.updateProjectionMatrix();
  }

  window.addEventListener("resize", resizeAll);
  resizeAll();

  let isAutoRotate = true;
  let lightsOn = true;
  let isDragging = false;
  let previousX = 0;
  let previousY = 0;

  const rotateButton = $("#heroRotateButton");
  const resetButton = $("#heroResetButton");
  const lightsButton = $("#treeLightsButton");

  rotateButton?.addEventListener("click", () => {
    isAutoRotate = !isAutoRotate;

    rotateButton.textContent = isAutoRotate
      ? "⟳ Avtomatik aylantirish"
      : "⏸ Aylantirish to‘xtadi";
  });

  resetButton?.addEventListener("click", () => {
    tree.rotation.set(0, 0, 0);

    camera.position.set(0, 4.2, 13.5);
    camera.lookAt(0, 3.3, 0);

    toast("Archa boshlang‘ich holatga qaytdi!");
  });

  lightsButton?.addEventListener("click", () => {
    lightsOn = !lightsOn;

    bulbs.forEach(bulb => {
      bulb.visible = lightsOn;
    });

    lightsButton.textContent = lightsOn
      ? "✦ Chiroqlar"
      : "✧ Chiroqlarni yoqish";
  });

  function pointerDown(event) {
    isDragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
  }

  function pointerMove(event) {
    if (!isDragging) return;

    const dx = event.clientX - previousX;
    const dy = event.clientY - previousY;

    tree.rotation.y += dx * .008;
    tree.rotation.x += dy * .003;

    tree.rotation.x = Math.max(
      -.25,
      Math.min(.25, tree.rotation.x)
    );

    previousX = event.clientX;
    previousY = event.clientY;
  }

  function pointerUp() {
    isDragging = false;
  }

  [canvasA, canvasB].forEach(canvas => {
    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointermove", pointerMove);
    canvas.addEventListener("pointerup", pointerUp);
    canvas.addEventListener("pointerleave", pointerUp);

    canvas.addEventListener("wheel", event => {
      event.preventDefault();

      camera.position.z = THREE.MathUtils.clamp(
        camera.position.z + event.deltaY * .008,
        9,
        19
      );
    }, { passive: false });
  });

  let time = 0;

  function animate() {
    requestAnimationFrame(animate);

    time += .016;

    if (isAutoRotate && !isDragging) {
      tree.rotation.y += .0025;
    }

    /* STAR ROTATION */
    star.rotation.y = Math.sin(time * .8) * .18;
    star.rotation.z = Math.sin(time * .6) * .07;

    /* STAR GLOW PULSE */
    const starPulse = 1 + Math.sin(time * 2.5) * .09;

    star.scale.set(
      1.5 * starPulse,
      1.5 * starPulse,
      1.5 * starPulse
    );

    starMaterial.emissiveIntensity =
      1.1 + Math.sin(time * 3) * .45;

    /* BLINKING TREE LIGHTS */
    bulbs.forEach((bulb, index) => {
      const pulse = .7 + Math.sin(time * 3 + index * .7) * .3;
      bulb.scale.setScalar(pulse);
    });

    renderers.forEach(item => {
      item.renderer.render(scene, camera);
    });
  }

  const loading = $("#treeLoading");
  if (loading) loading.style.display = "none";

  animate();
}

start3D();

/* WISHES */
const wishForm = $("#wishForm");
const wishInput = $("#wishInput");
const wishList = $("#wishList");

function loadWishes() {
  if (!wishList) return;

  let wishes = [];

  try {
    wishes = JSON.parse(
      localStorage.getItem("nyear-wishes") || "[]"
    );

    if (!Array.isArray(wishes)) wishes = [];
  } catch {
    wishes = [];
  }

  wishList.replaceChildren();

  wishes.slice(-30).reverse().forEach(wish => {
    const item = document.createElement("div");
    item.className = "wish-item";
    item.textContent = "✨ " + wish;
    wishList.appendChild(item);
  });
}

wishForm?.addEventListener("submit", event => {
  event.preventDefault();

  const wish = wishInput.value.trim();

  if (!wish) {
    toast("Avval tilagingizni yozing.");
    return;
  }

  let wishes = [];

  try {
    wishes = JSON.parse(
      localStorage.getItem("nyear-wishes") || "[]"
    );

    if (!Array.isArray(wishes)) wishes = [];
  } catch {
    wishes = [];
  }

  wishes.push(wish);

  localStorage.setItem(
    "nyear-wishes",
    JSON.stringify(wishes.slice(-100))
  );

  wishInput.value = "";
  loadWishes();

  toast("Tilagingiz saqlandi! ✨");
});

loadWishes();

console.log("N.YEAR 2027 — 36 000 branch tree loaded!");
/* =================================
   YOUTUBE BACKGROUND VIDEO CONTROL
================================= */

(function initializeBackgroundVideo() {
  const videoId = "z2vUstovcBA";

  const soundButton = document.getElementById("soundToggle");
  const videoButton = document.getElementById("videoToggle");
  const soundIcon = document.getElementById("soundIcon");
  const videoIcon = document.getElementById("videoIcon");

  let player = null;
  let isMuted = true;
  let isPlaying = true;

  // YouTube IFrame API ni yuklash
  const apiScript = document.createElement("script");
  apiScript.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(apiScript);

  // API tayyor bo‘lganda
  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player("youtubePlayer", {
      videoId: videoId,

      playerVars: {
        autoplay: 1,
        mute: 1,
        controls: 0,
        loop: 1,
        playlist: videoId,
        playsinline: 1,
        rel: 0,
        disablekb: 1,
        modestbranding: 1
      },

      events: {
        onReady: function (event) {
          event.target.mute();
          event.target.playVideo();
          soundIcon.textContent = "🔇";
          videoIcon.textContent = "⏸";
        },

        onStateChange: function (event) {
          if (event.data === YT.PlayerState.ENDED) {
            player.seekTo(0);
            player.playVideo();
          }

          if (event.data === YT.PlayerState.PLAYING) {
            isPlaying = true;
            videoIcon.textContent = "⏸";
          }

          if (event.data === YT.PlayerState.PAUSED) {
            isPlaying = false;
            videoIcon.textContent = "▶";
          }
        }
      }
    });
  };

  // Ovoz
  soundButton.addEventListener("click", function () {
    if (!player || !player.unMute) return;

    if (isMuted) {
      player.unMute();
      player.setVolume(70);
      soundIcon.textContent = "🔊";
      isMuted = false;
    } else {
      player.mute();
      soundIcon.textContent = "🔇";
      isMuted = true;
    }
  });

  // Play / Pause
  videoButton.addEventListener("click", function () {
    if (!player || !player.playVideo) return;

    if (isPlaying) {
      player.pauseVideo();
      videoIcon.textContent = "▶";
      isPlaying = false;
    } else {
      player.playVideo();
      videoIcon.textContent = "⏸";
      isPlaying = true;
    }
  });
})();
