
import * as THREE from "three";

/* =========================================
   N.YEAR 2027 — PREMIUM CHRISTMAS EXPERIENCE
   ========================================= */

const $ = (selector) => document.querySelector(selector);

const toast = $("#toast");

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function random(min, max) {
    return Math.random() * (max - min) + min;
}

/* =========================================
   MOBILE MENU
   ========================================= */

const menuButton = $("#menuButton");
const nav = $("#nav");

menuButton?.addEventListener("click", () => {
    const active = nav?.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", String(!!active));
});

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav?.classList.remove("active");
        menuButton?.setAttribute("aria-expanded", "false");
    });
});

/* =========================================
   COUNTDOWN
   ========================================= */

function updateCountdown() {
    const target = new Date("2027-01-01T00:00:00+05:00");
    const now = new Date();

    let difference = Math.max(0, target.getTime() - now.getTime());

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor(difference / 3600000) % 24;
    const minutes = Math.floor(difference / 60000) % 60;
    const seconds = Math.floor(difference / 1000) % 60;

    if ($("#days")) $("#days").textContent = String(days).padStart(3, "0");
    if ($("#hours")) $("#hours").textContent = String(hours).padStart(2, "0");
    if ($("#minutes")) $("#minutes").textContent = String(minutes).padStart(2, "0");
    if ($("#seconds")) $("#seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* =========================================
   SNOW ANIMATION — HIGH DPI
   ========================================= */

const snowCanvas = $("#snowCanvas");
const snowContext = snowCanvas?.getContext("2d");

let snowflakes = [];

function resizeSnow() {
    if (!snowCanvas || !snowContext) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    snowCanvas.width = Math.round(width * dpr);
    snowCanvas.height = Math.round(height * dpr);

    snowCanvas.style.width = width + "px";
    snowCanvas.style.height = height + "px";

    snowContext.setTransform(dpr, 0, 0, dpr, 0, 0);

    snowflakes = Array.from({ length: 150 }, () => ({
        x: random(0, width),
        y: random(0, height),
        radius: random(1, 3.5),
        speed: random(0.5, 1.8),
        drift: random(-0.5, 0.5),
        opacity: random(0.3, 0.9)
    }));
}

function animateSnow() {
    if (!snowContext) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    snowContext.clearRect(0, 0, width, height);

    snowflakes.forEach(flake => {
        snowContext.beginPath();
        snowContext.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        snowContext.fillStyle = `rgba(255,255,255,${flake.opacity})`;
        snowContext.fill();

        flake.y += flake.speed;
        flake.x += flake.drift;

        if (flake.y > height + 5) {
            flake.y = -5;
            flake.x = random(0, width);
        }

        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    });

    requestAnimationFrame(animateSnow);
}

resizeSnow();
animateSnow();

window.addEventListener("resize", resizeSnow);

/* =========================================
   THREE.JS MATERIALS AND HELPERS
   ========================================= */

const treeSystems = [];

const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xffd36c,
    metalness: 0.75,
    roughness: 0.2,
    emissive: 0x6b3800,
    emissiveIntensity: 0.4
});

const snowMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.88
});

function addSphere(parent, radius, material, x, y, z, scale = 1) {
    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 24, 20),
        material
    );

    mesh.position.set(x, y, z);
    mesh.scale.setScalar(scale);
    parent.add(mesh);

    return mesh;
}

function addCylinder(parent, top, bottom, height, material, x, y, z) {
    const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(top, bottom, height, 16),
        material
    );

    mesh.position.set(x, y, z);
    parent.add(mesh);

    return mesh;
}

/* =========================================
   SNOWMAN — FULL 3D CHARACTER
   ========================================= */

function createSnowman(scene) {
    const snowman = new THREE.Group();

    const white = new THREE.MeshStandardMaterial({
        color: 0xf7fbff,
        roughness: 0.65
    });

    const black = new THREE.MeshStandardMaterial({
        color: 0x161b27,
        roughness: 0.5
    });

    const orange = new THREE.MeshStandardMaterial({
        color: 0xff812c,
        roughness: 0.6
    });

    const red = new THREE.MeshStandardMaterial({
        color: 0xb51f38,
        roughness: 0.7
    });

    const brown = new THREE.MeshStandardMaterial({
        color: 0x69432e
    });

    // Three snowballs
    addSphere(snowman, 0.66, white, 0, 0.68, 0);
    addSphere(snowman, 0.49, white, 0, 1.65, 0);
    addSphere(snowman, 0.37, white, 0, 2.38, 0);

    // Eyes
    addSphere(snowman, 0.055, black, -0.13, 2.43, 0.32);
    addSphere(snowman, 0.055, black, 0.13, 2.43, 0.32);

    // Carrot nose
    const nose = new THREE.Mesh(
        new THREE.ConeGeometry(0.09, 0.42, 12),
        orange
    );

    nose.position.set(0, 2.32, 0.45);
    nose.rotation.x = Math.PI / 2;
    snowman.add(nose);

    // Smile
    for (let i = 0; i < 5; i++) {
        const angle = Math.PI * 0.15 + i * 0.18;

        addSphere(
            snowman,
            0.025,
            black,
            Math.cos(angle) * 0.13,
            2.19 - Math.sin(angle) * 0.08,
            0.34
        );
    }

    // Buttons
    for (let i = 0; i < 3; i++) {
        addSphere(
            snowman,
            0.055,
            black,
            0,
            1.85 - i * 0.32,
            0.48
        );
    }

    // Red scarf
    const scarf = new THREE.Mesh(
        new THREE.TorusGeometry(0.4, 0.11, 12, 32),
        red
    );

    scarf.position.y = 2.02;
    scarf.rotation.x = Math.PI / 2;
    snowman.add(scarf);

    const scarfTail = addCylinder(
        snowman, 0.09, 0.09, 0.48, red, 0.28, 1.78, 0.36
    );
    scarfTail.rotation.z = -0.25;

    // Black hat
    addCylinder(snowman, 0.43, 0.43, 0.10, black, 0, 2.72, 0);
    addCylinder(snowman, 0.27, 0.32, 0.48, black, 0, 3.0, 0);

    // Hat ribbon
    addCylinder(snowman, 0.28, 0.28, 0.09, red, 0, 2.85, 0);

    // Wooden arms
    for (const side of [-1, 1]) {
        const arm = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.06, 0.95, 8),
            brown
        );

        arm.position.set(side * 0.65, 1.65, 0);
        arm.rotation.z = side * -0.85;
        snowman.add(arm);

        for (let j = 0; j < 3; j++) {
            const twig = new THREE.Mesh(
                new THREE.CylinderGeometry(0.025, 0.035, 0.34, 6),
                brown
            );

            twig.position.set(
                side * (0.98 + j * 0.04),
                1.92 + j * 0.08,
                0
            );

            twig.rotation.z = side * (0.5 + j * 0.3);
            snowman.add(twig);
        }
    }

    // Snowman base
    addSphere(snowman, 0.8, snowMaterial, 0, 0.08, 0, 1);

    snowman.scale.setScalar(0.85);
    snowman.position.set(-4.0, -2.8, 0.3);

    scene.add(snowman);

    return snowman;
}

/* =========================================
   SNOW MAIDEN — FULL 3D CHARACTER
   ========================================= */

function createSnowMaiden(scene) {
    const maiden = new THREE.Group();

    const white = new THREE.MeshStandardMaterial({
        color: 0xf5fbff,
        roughness: 0.5
    });

    const blue = new THREE.MeshStandardMaterial({
        color: 0x56a9d9,
        metalness: 0.25,
        roughness: 0.35
    });

    const lightBlue = new THREE.MeshStandardMaterial({
        color: 0xa9e4ff,
        metalness: 0.35,
        roughness: 0.25
    });

    const hairMaterial = new THREE.MeshStandardMaterial({
        color: 0x9b653f,
        roughness: 0.8
    });

    const skin = new THREE.MeshStandardMaterial({
        color: 0xf4c8a9,
        roughness: 0.8
    });

    const dark = new THREE.MeshStandardMaterial({
        color: 0x263248
    });

    // Dress body
    const dress = new THREE.Mesh(
        new THREE.ConeGeometry(0.75, 1.65, 32),
        blue
    );

    dress.position.y = 0.93;
    maiden.add(dress);

    // Dress decorative lower edge
    const dressBottom = new THREE.Mesh(
        new THREE.TorusGeometry(0.71, 0.07, 12, 40),
        lightBlue
    );

    dressBottom.position.y = 0.12;
    dressBottom.rotation.x = Math.PI / 2;
    maiden.add(dressBottom);

    // Upper body
    addSphere(maiden, 0.36, blue, 0, 1.72, 0, 1.1);

    // Head
    addSphere(maiden, 0.35, skin, 0, 2.25, 0.02);

    // Hair
    addSphere(maiden, 0.36, hairMaterial, 0, 2.44, -0.05);

    // Hair sides
    for (const side of [-1, 1]) {
        const hair = new THREE.Mesh(
            new THREE.CylinderGeometry(0.10, 0.13, 0.75, 12),
            hairMaterial
        );

        hair.position.set(side * 0.31, 2.0, -0.02);
        maiden.add(hair);
    }

    // Eyes
    addSphere(maiden, 0.045, dark, -0.13, 2.29, 0.32);
    addSphere(maiden, 0.045, dark, 0.13, 2.29, 0.32);

    // Smile
    addSphere(maiden, 0.035, dark, 0, 2.12, 0.33);

    // Crown
    const crown = new THREE.Group();

    const crownBase = new THREE.Mesh(
        new THREE.TorusGeometry(0.3, 0.055, 10, 32),
        goldMaterial
    );

    crownBase.rotation.x = Math.PI / 2;
    crown.add(crownBase);

    for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2;

        const point = new THREE.Mesh(
            new THREE.ConeGeometry(0.07, 0.28, 8),
            goldMaterial
        );

        point.position.set(
            Math.cos(angle) * 0.29,
            0.12,
            Math.sin(angle) * 0.29
        );

        crown.add(point);
    }

    crown.position.y = 2.59;
    maiden.add(crown);

    // Blue sleeves and arms
    for (const side of [-1, 1]) {
        const arm = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11, 0.13, 0.75, 12),
            blue
        );

        arm.position.set(side * 0.53, 1.62, 0);
        arm.rotation.z = side * 0.65;
        maiden.add(arm);

        addSphere(
            maiden,
            0.12,
            white,
            side * 0.79,
            1.39,
            0.02
        );
    }

    // Dress decorations
    for (let i = 0; i < 5; i++) {
        addSphere(
            maiden,
            0.045,
            goldMaterial,
            0,
            1.65 - i * 0.22,
            0.35
        );
    }

    // Snowy shoes
    addSphere(maiden, 0.19, dark, -0.2, 0.05, 0.08);
    addSphere(maiden, 0.19, dark, 0.2, 0.05, 0.08);

    maiden.scale.setScalar(0.88);
    maiden.position.set(4.0, -2.8, 0.3);

    scene.add(maiden);

    return maiden;
}

/* =========================================
   CHRISTMAS TREE — 3D MODEL
   ========================================= */

function createChristmasTree(canvas, options = {}) {
    if (!canvas) return null;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        38,
        1,
        0.1,
        100
    );

    camera.position.set(0, 3.2, options.small ? 13 : 16);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 2)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    /* LIGHTING */

    scene.add(new THREE.AmbientLight(0xffffff, 1.8));

    const mainLight = new THREE.PointLight(0xffe4ae, 110, 40);
    mainLight.position.set(4, 7, 7);
    scene.add(mainLight);

    const blueLight = new THREE.PointLight(0x8edcff, 80, 35);
    blueLight.position.set(-5, 2, -5);
    scene.add(blueLight);

    const frontLight = new THREE.PointLight(0xffffff, 35, 30);
    frontLight.position.set(0, 1, 8);
    scene.add(frontLight);

    const tree = new THREE.Group();
    scene.add(tree);

    /* TRUNK */

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.4, 2, 16),
        new THREE.MeshStandardMaterial({
            color: 0x704329,
            roughness: 1
        })
    );

    trunk.position.y = -2.5;
    tree.add(trunk);

    /* TREE LAYERS */

    const branchMaterial = new THREE.MeshStandardMaterial({
        color: 0x145431,
        roughness: 0.88
    });

    for (let layer = 0; layer < 30; layer++) {
        const y = -2.7 + layer * 0.17;
        const radius = 2.5 * (1 - layer / 32);

        for (let branch = 0; branch < 14; branch++) {
            const angle =
                (branch / 14) * Math.PI * 2 + layer * 0.37;

            const length = radius * random(0.72, 1.05);

            const branchMesh = new THREE.Mesh(
                new THREE.ConeGeometry(0.11, length, 5),
                branchMaterial
            );

            branchMesh.position.set(
                Math.cos(angle) * radius * 0.45,
                y,
                Math.sin(angle) * radius * 0.45
            );

            branchMesh.rotation.z = Math.cos(angle) * 0.65;
            branchMesh.rotation.x = Math.sin(angle) * 0.65;
            branchMesh.rotation.y = angle;

            tree.add(branchMesh);
        }
    }

    /* 7200 INDIVIDUAL NEEDLES */

    const needleGeometry = new THREE.ConeGeometry(
        0.025,
        0.38,
        3
    );

    needleGeometry.translate(0, 0.19, 0);

    const needleMaterial = new THREE.MeshStandardMaterial({
        color: 0x247344,
        roughness: 0.72,
        metalness: 0.04
    });

    const needleCount = 7200;

    const needles = new THREE.InstancedMesh(
        needleGeometry,
        needleMaterial,
        needleCount
    );

    const dummy = new THREE.Object3D();

    const greenShades = [
        new THREE.Color("#0c492b"),
        new THREE.Color("#176c3d"),
        new THREE.Color("#23894e"),
        new THREE.Color("#2d7543"),
        new THREE.Color("#3b9258")
    ];

    for (let i = 0; i < needleCount; i++) {
        const heightPosition = random(0, 1);
        const y = -3 + heightPosition * 6.2;

        const maximumRadius = 2.45 * (1 - heightPosition);
        const angle = random(0, Math.PI * 2);

        const radius = random(
            maximumRadius * 0.35,
            Math.max(maximumRadius, 0.08)
        );

        dummy.position.set(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius
        );

        dummy.rotation.set(
            random(-0.8, 0.8),
            angle,
            random(-0.7, 0.7)
        );

        const size = random(0.65, 1.4);
        dummy.scale.set(size, size, size);

        dummy.updateMatrix();
        needles.setMatrixAt(i, dummy.matrix);

        const shade = greenShades[
            Math.floor(Math.random() * greenShades.length)
        ];

        needles.setColorAt(i, shade);
    }

    needles.instanceMatrix.needsUpdate = true;

    if (needles.instanceColor) {
        needles.instanceColor.needsUpdate = true;
    }

    tree.add(needles);

    /* CHRISTMAS ORNAMENTS */

    const ornamentColors = [
        0xd72d45,
        0xf3d99a,
        0x8bc8ec,
        0xfff4df,
        0xb72a40
    ];

    for (let i = 0; i < 110; i++) {
        const y = random(-2.7, 2.9);
        const heightPosition = (y + 3) / 6.2;

        const radius = 2.35 * (1 - heightPosition);
        const angle = random(0, Math.PI * 2);

        const ornament = new THREE.Mesh(
            new THREE.SphereGeometry(0.105, 16, 16),
            new THREE.MeshStandardMaterial({
                color: ornamentColors[
                    Math.floor(Math.random() * ornamentColors.length)
                ],
                metalness: 0.55,
                roughness: 0.2,
                emissive: 0x552222,
                emissiveIntensity: 0.25
            })
        );

        ornament.position.set(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius
        );

        tree.add(ornament);
    }

    /* GARLAND */

    const bulbGeometry = new THREE.SphereGeometry(0.045, 10, 10);

    const bulbMaterials = [
        new THREE.MeshBasicMaterial({ color: 0xffd66e }),
        new THREE.MeshBasicMaterial({ color: 0x8bdcff }),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
        new THREE.MeshBasicMaterial({ color: 0xff738c })
    ];

    const bulbGroup = new THREE.Group();

    for (let i = 0; i < 240; i++) {
        const progress = i / 240;
        const y = 2.9 - progress * 5.7;
        const radius = 2.35 * (1 - progress);
        const angle = progress * Math.PI * 2 * 9;

        const bulb = new THREE.Mesh(
            bulbGeometry,
            bulbMaterials[i % bulbMaterials.length]
        );

        bulb.position.set(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius
        );

        bulbGroup.add(bulb);
    }

    tree.add(bulbGroup);

    /* TOP STAR */

    const star = new THREE.Group();
    const starShape = new THREE.Shape();

    for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5 - Math.PI / 2;
        const radius = i % 2 === 0 ? 0.42 : 0.19;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        if (i === 0) starShape.moveTo(x, y);
        else starShape.lineTo(x, y);
    }

    starShape.closePath();

    const starGeometry = new THREE.ExtrudeGeometry(
        starShape,
        {
            depth: 0.12,
            bevelEnabled: true,
            bevelSegments: 3,
            bevelSize: 0.025,
            bevelThickness: 0.025
        }
    );

    const starMesh = new THREE.Mesh(
        starGeometry,
        new THREE.MeshStandardMaterial({
            color: 0xffd56a,
            emissive: 0xffa900,
            emissiveIntensity: 1.5,
            metalness: 0.6,
            roughness: 0.2
        })
    );

    star.add(starMesh);
    star.position.y = 3.35;
    tree.add(star);

    /* GROUND */

    const ground = new THREE.Mesh(
        new THREE.CircleGeometry(3.2, 64),
        new THREE.MeshStandardMaterial({
            color: 0xbedff0,
            roughness: 0.85,
            transparent: true,
            opacity: 0.25
        })
    );

    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -3.05;
    scene.add(ground);

    /* SNOWMAN AND SNOW MAIDEN */

    let snowman = null;
    let snowMaiden = null;

    if (!options.small) {
        snowman = createSnowman(scene);
        snowMaiden = createSnowMaiden(scene);
    }

    /* INTERACTION */

    let rotationEnabled = true;
    let lightsEnabled = true;
    let rotationSpeed = options.speed || 0.003;

    let dragging = false;
    let previousX = 0;
    let previousY = 0;

    canvas.addEventListener("pointerdown", event => {
        dragging = true;
        previousX = event.clientX;
        previousY = event.clientY;

        canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener("pointermove", event => {
        if (!dragging) return;

        const dx = event.clientX - previousX;
        const dy = event.clientY - previousY;

        tree.rotation.y += dx * 0.008;
        tree.rotation.x += dy * 0.004;

        tree.rotation.x = THREE.MathUtils.clamp(
            tree.rotation.x,
            -0.5,
            0.5
        );

        previousX = event.clientX;
        previousY = event.clientY;
    });

    function stopDragging() {
        dragging = false;
    }

    canvas.addEventListener("pointerup", stopDragging);
    canvas.addEventListener("pointercancel", stopDragging);
    canvas.addEventListener("lostpointercapture", stopDragging);

    canvas.addEventListener("wheel", event => {
        if (options.small) return;

        event.preventDefault();

        camera.position.z += event.deltaY * 0.008;

        camera.position.z = THREE.MathUtils.clamp(
            camera.position.z,
            11,
            23
        );
    }, { passive: false });

    /* RESIZE */

    function resize() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (!width || !height) return;

        renderer.setSize(width, height, false);

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    resize();

    /* ANIMATION */

    const clock = new THREE.Clock();

    let animationFrame;

    function animate() {
        animationFrame = requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();

        if (rotationEnabled && !dragging) {
            tree.rotation.y += rotationSpeed;
        }

        if (lightsEnabled) {
            bulbGroup.children.forEach((bulb, index) => {
                const pulse = Math.sin(elapsed * 3 + index * 0.2);

                bulb.scale.setScalar(
                    0.85 + (pulse + 1) * 0.2
                );
            });
        }

        star.rotation.y = elapsed * 0.8;
        star.rotation.z = Math.sin(elapsed * 1.5) * 0.08;

        if (snowman) {
            snowman.rotation.y = Math.sin(elapsed * 0.7) * 0.08;
        }

        if (snowMaiden) {
            snowMaiden.rotation.y = Math.sin(elapsed * 0.7 + 1) * 0.08;
        }

        renderer.render(scene, camera);
    }

    animate();

    const system = {
        tree,
        renderer,
        camera,
        bulbGroup,
        snowman,
        snowMaiden,

        toggleSpin() {
            rotationEnabled = !rotationEnabled;
            return rotationEnabled;
        },

        toggleLights() {
            lightsEnabled = !lightsEnabled;
            bulbGroup.visible = lightsEnabled;
            return lightsEnabled;
        },

        reset() {
            tree.rotation.set(0, 0, 0);
            camera.position.set(
                0,
                3.2,
                options.small ? 13 : 16
            );
            camera.lookAt(0, 0, 0);
        },

        changeSpeed() {
            rotationSpeed =
                rotationSpeed === 0.003 ? 0.012 : 0.003;

            return rotationSpeed;
        },

        destroy() {
            cancelAnimationFrame(animationFrame);
            observer.disconnect();
            renderer.dispose();
        }
    };

    treeSystems.push(system);

    return system;
}

/* =========================================
   CREATE BOTH TREES
   ========================================= */

const heroTree = createChristmasTree(
    $("#heroTree"),
    {
        small: true,
        speed: 0.002
    }
);

const mainTree = createChristmasTree(
    $("#mainTree"),
    {
        small: false,
        speed: 0.003
    }
);

/* =========================================
   TREE BUTTONS
   ========================================= */

$("#spin")?.addEventListener("click", () => {
    const active = mainTree?.toggleSpin();

    showToast(
        active
            ? "Archa aylanishni boshladi! ✨"
            : "Archa aylanishi to‘xtatildi."
    );
});

$("#lights")?.addEventListener("click", () => {
    const active = mainTree?.toggleLights();

    showToast(
        active
            ? "Chiroqlar yoqildi! 💡"
            : "Chiroqlar o‘chirildi."
    );
});

$("#reset")?.addEventListener("click", () => {
    mainTree?.reset();
    showToast("Archa boshlang‘ich holatga qaytdi!");
});

$("#speed")?.addEventListener("click", () => {
    const speed = mainTree?.changeSpeed();

    showToast(
        speed > 0.003
            ? "Archa tezroq aylanmoqda!"
            : "Archa sekinroq aylanmoqda!"
    );
});

/* =========================================
   GIFTS
   ========================================= */

document.querySelectorAll(".gift").forEach(gift => {
    gift.addEventListener("click", () => {
        showToast(gift.dataset.message || "Yangi yil muborak!");
    });
});

/* =========================================
   WISHES
   ========================================= */

const wishInput = $("#wishInput");
const wishButton = $("#wishButton");
const wishList = $("#wishList");

let wishes = [];

try {
    const saved = JSON.parse(
        localStorage.getItem("nyear-wishes") || "[]"
    );

    wishes = Array.isArray(saved)
        ? saved.filter(item => typeof item === "string")
        : [];
} catch {
    wishes = [];
}

function renderWishes() {
    if (!wishList) return;

    wishList.replaceChildren();

    wishes.slice(-12).reverse().forEach(wish => {
        const item = document.createElement("div");

        item.className = "wish-item";
        item.textContent = "✨ " + wish;

        wishList.appendChild(item);
    });
}

wishButton?.addEventListener("click", () => {
    const value = wishInput?.value.trim();

    if (!value) {
        showToast("Avval tilagingizni yozing!");
        return;
    }

    wishes.push(value);
    wishes = wishes.slice(-50);

    try {
        localStorage.setItem(
            "nyear-wishes",
            JSON.stringify(wishes)
        );
    } catch {
        showToast("Brauzerda saqlash imkoni bo‘lmadi.");
    }

    wishInput.value = "";
    renderWishes();

    showToast("Tilagingiz saqlandi! ✨");
});

wishInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        wishButton?.click();
    }
});

renderWishes();

/* =========================================
   FIREWORKS
   ========================================= */

const fireworksButton = $("#fireworksButton");

fireworksButton?.addEventListener("click", () => {
    showToast("Yangi yil bayrami boshlandi! 🎆");

    const colors = [
        "#ffdf8b",
        "#ffffff",
        "#91c8e8",
        "#ff617b",
        "#d94359"
    ];

    for (let i = 0; i < 45; i++) {
        const spark = document.createElement("div");

        spark.textContent = "✦";

        Object.assign(spark.style, {
            position: "fixed",
            left: random(5, 95) + "vw",
            top: random(10, 80) + "vh",
            zIndex: "30",
            pointerEvents: "none",
            fontSize: random(15, 35) + "px",
            color: colors[
                Math.floor(Math.random() * colors.length)
            ],
            animation: "fireworkPop 1.3s ease-out forwards"
        });

        document.body.appendChild(spark);

        setTimeout(() => spark.remove(), 1400);
    }
});

/* =========================================
   YOUTUBE BACKGROUND
   ========================================= */

let ytPlayer = null;
let youtubeReady = false;

const YOUTUBE_VIDEO_ID = "pH7U1jtAg64";

function resizeBackgroundVideo() {
    const cover = $(".video-cover");

    if (!cover) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const videoWidth = Math.max(width, height * 16 / 9);
    const videoHeight = Math.max(height, width * 9 / 16);

    cover.style.width = videoWidth + "px";
    cover.style.height = videoHeight + "px";

    cover.style.left = (width - videoWidth) / 2 + "px";
    cover.style.top = (height - videoHeight) / 2 + "px";
}

function initializeYouTube() {
    if (ytPlayer || !window.YT?.Player) return;
    if (!$("#playerHost")) return;

    ytPlayer = new YT.Player("playerHost", {
        videoId: YOUTUBE_VIDEO_ID,

        playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            loop: 1,
            playlist: YOUTUBE_VIDEO_ID,
            playsinline: 1,
            rel: 0,
            modestbranding: 1
        },

        events: {
            onReady(event) {
                youtubeReady = true;

                event.target.mute();
                event.target.playVideo();

                resizeBackgroundVideo();

                setTimeout(resizeBackgroundVideo, 1000);

                console.log("YouTube player tayyor.");
            },

            onError(event) {
                console.error("YouTube xatolik kodi:", event.data);

                showToast(
                    "Video ochilmadi. Video ID yoki ruxsatni tekshiring."
                );
            }
        }
    });
}

window.onYouTubeIframeAPIReady = initializeYouTube;

window.addEventListener("resize", resizeBackgroundVideo);

resizeBackgroundVideo();

if (window.YT?.Player) {
    initializeYouTube();
}

/* =========================================
   OPTIONAL VIDEO CONTROLS
   ========================================= */

$("#videoToggle")?.addEventListener("click", () => {
    if (!youtubeReady || !ytPlayer) return;

    if (ytPlayer.getPlayerState() === YT.PlayerState.PLAYING) {
        ytPlayer.pauseVideo();
    } else {
        ytPlayer.playVideo();
    }
});

$("#sound")?.addEventListener("click", () => {
    if (!youtubeReady || !ytPlayer) return;

    if (ytPlayer.isMuted()) {
        ytPlayer.unMute();
        showToast("Ovoz yoqildi! 🔊");
    } else {
        ytPlayer.mute();
        showToast("Ovoz o‘chirildi.");
    }
});

/* =========================================
   FIREWORK ANIMATION
   ========================================= */

const animationStyle = document.createElement("style");

animationStyle.textContent = `
@keyframes fireworkPop {
    0% {
        transform: scale(.2) rotate(0deg);
        opacity: 1;
    }

    100% {
        transform: scale(3) rotate(180deg);
        opacity: 0;
    }
}
`;

document.head.appendChild(animationStyle);

/* =========================================
   FINAL
   ========================================= */

console.log(
    "N.YEAR 2027 — PREMIUM CHRISTMAS EXPERIENCE READY! 🎄"
);
