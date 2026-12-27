import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

/* =====================================================
   FESTIVAL GRID — THE MAGIC OF DIWALI
   BHIMAPURAM
===================================================== */

const get = id => document.getElementById(id);
const hide = id => get(id)?.classList.add("hidden");
const show = id => get(id)?.classList.remove("hidden");

/* ================= RENDERER ================= */

/* ================= RENDERER FIX ================= */

const canvas = document.getElementById("game-canvas");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101c35);
scene.fog = new THREE.Fog(0x101c35, 45, 120);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    300
);

camera.position.set(0, 2, 13);
camera.lookAt(0, 2, -20);

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: false
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.setSize(
    window.innerWidth,
    window.innerHeight,
    false
);

renderer.setClearColor(0x101c35, 1);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.5;

canvas.style.display = "block";
canvas.style.visibility = "visible";
canvas.style.opacity = "1";

/* ================= LIGHTING ================= */

scene.add(
    new THREE.HemisphereLight(0xa8caff, 0x54301c, 1.8)
);

const moon = new THREE.DirectionalLight(0xc4d6ff, 1.5);
moon.position.set(-15, 25, 12);
moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
scene.add(moon);

const centralLight = new THREE.PointLight(
    0xffad4c, 2.2, 45
);
centralLight.position.set(0, 7, -18);
scene.add(centralLight);

/* ================= MATERIALS ================= */

function makeMaterial(color, roughness = 0.82) {
    return new THREE.MeshStandardMaterial({
        color,
        roughness
    });
}

const materials = {
    road: makeMaterial("#39343a"),
    pavement: makeMaterial("#857469"),
    gold: makeMaterial("#e9bd6b"),
    wood: makeMaterial("#482619"),
    roof: makeMaterial("#51332a"),
    clay: makeMaterial("#a64d27"),
    clayRim: makeMaterial("#d47b43")
};

function box(parent, x, y, z, w, h, d, material) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        material
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);

    return mesh;
}

function sphere(
    parent,
    x,
    y,
    z,
    radius,
    material,
    scale = [1, 1, 1]
) {
    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 20, 16),
        material
    );

    mesh.position.set(x, y, z);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    parent.add(mesh);

    return mesh;
}

/* ================= BHIMAPURAM STREET ================= */

box(
    scene, 0, -0.25, -23,
    8, 0.4, 105,
    materials.road
);

box(
    scene, -4.35, 0, -23,
    0.8, 0.2, 105,
    materials.pavement
);

box(
    scene, 4.35, 0, -23,
    0.8, 0.2, 105,
    materials.pavement
);

// Stone pavement details

for (let z = 20; z > -75; z -= 2.5) {

    box(
        scene, -4.35, 0.11, z,
        0.75, 0.025, 0.035,
        makeMaterial("#b39a7e")
    );

    box(
        scene, 4.35, 0.11, z,
        0.75, 0.025, 0.035,
        makeMaterial("#b39a7e")
    );
}

/* ================= COLOURFUL INDIAN HOUSES ================= */

const houseColours = [
    "#147ca6",
    "#a83e71",
    "#d17a35",
    "#477c64",
    "#7751a0",
    "#d1a03e",
    "#347a91",
    "#b65445"
];

function createHouse(side, z, colour) {

    const house = new THREE.Group();

    house.position.set(side * 6.5, 0, z);

    house.rotation.y = side === -1
        ? Math.PI / 2
        : -Math.PI / 2;

    scene.add(house);

    const wall = makeMaterial(colour);
    const trim = makeMaterial("#f3c77c");
    const wood = makeMaterial("#472519");
    const roof = makeMaterial("#49302b");

    // Main building

    box(house, 0, 2.1, 0, 5.8, 4.2, 5.2, wall);

    box(house, 0, 4.25, 0, 6.1, 0.22, 5.5, trim);
    box(house, 0, 4.5, 0, 6.3, 0.3, 5.7, roof);

    // Main entrance

    box(house, 0, 1.2, 2.67, 1.4, 2.4, 0.16, wood);

    box(house, -0.72, 1.2, 2.77, 0.13, 2.55, 0.18, trim);
    box(house, 0.72, 1.2, 2.77, 0.13, 2.55, 0.18, trim);
    box(house, 0, 2.48, 2.77, 1.55, 0.15, 0.18, trim);

    box(house, -0.32, 1.2, 2.78, 0.04, 2.1, 0.04, trim);
    box(house, 0.32, 1.2, 2.78, 0.04, 2.1, 0.04, trim);

    sphere(house, 0.5, 1.2, 2.85, 0.06, materials.gold);

    // Decorative arched windows

    for (const x of [-2, 2]) {

        box(house, x, 2.1, 2.68, 0.95, 1.35, 0.13, wood);

        box(
            house, x, 2.1, 2.76,
            0.74, 1.12, 0.05,
            new THREE.MeshStandardMaterial({
                color: "#ffc46c",
                emissive: "#9a4312",
                emissiveIntensity: 0.8
            })
        );

        box(house, x, 2.1, 2.81, 0.06, 1.2, 0.05, trim);
        box(house, x, 2.1, 2.81, 0.8, 0.06, 0.05, trim);

        const arch = new THREE.Mesh(
            new THREE.TorusGeometry(
                0.39, 0.065, 10, 32, Math.PI
            ),
            trim
        );

        arch.position.set(x, 2.76, 2.75);
        house.add(arch);
    }

    // Balcony

    box(house, 0, 3.35, 2.95, 3.8, 0.15, 0.7, trim);
    box(house, 0, 3.75, 3.23, 3.8, 0.12, 0.12, trim);

    for (let x = -1.7; x <= 1.7; x += 0.4) {
        box(house, x, 3.55, 3.23, 0.07, 0.38, 0.07, trim);
    }

    // Decorative columns

    for (const x of [-2.7, 2.7]) {
        box(house, x, 2.1, 2.7, 0.18, 4.1, 0.2, trim);
    }

    // Entrance steps

    box(house, 0, 0.13, 3.05, 2.4, 0.25, 0.85, materials.pavement);
    box(house, 0, 0.28, 3.4, 2.1, 0.12, 0.45, trim);

    // Entrance lantern

    const lanternMaterial = new THREE.MeshStandardMaterial({
        color: "#ffbd50",
        emissive: "#ff8120",
        emissiveIntensity: 1.7
    });

    box(house, 0, 3, 3.5, 0.3, 0.42, 0.3, lanternMaterial);

    const lanternLight = new THREE.PointLight(
        0xffa43a, 1.4, 7
    );

    lanternLight.position.set(0, 3, 3.7);
    house.add(lanternLight);

    // Floral decoration

    for (let i = 0; i < 8; i++) {

        const angle = i * Math.PI / 4;

        sphere(
            house,
            Math.cos(angle) * 0.35,
            2 + Math.sin(angle) * 0.35,
            2.79,
            0.11,
            trim
        );
    }
}

// Build houses on both sides

for (let i = 0; i < 8; i++) {

    createHouse(-1, 7 - i * 8, houseColours[i]);

    createHouse(
        1,
        4 - i * 8,
        houseColours[(i + 3) % 8]
    );
}

/* ================= FESTIVE STRING LIGHTS ================= */

const bulbColours = [
    "#ffcf62",
    "#ff66a5",
    "#69d9ff",
    "#fff0a1",
    "#a78aff"
];

for (let z = 15; z > -60; z -= 8) {

    const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-6, 6, z),
        new THREE.Vector3(0, 4.8, z - 1),
        new THREE.Vector3(6, 6, z)
    );

    const wire = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 30, 0.025, 6, false),
        makeMaterial("#35251e")
    );

    scene.add(wire);

    for (let i = 0; i <= 12; i++) {

        const p = curve.getPoint(i / 12);

        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.09, 12, 12),
            new THREE.MeshBasicMaterial({
                color: bulbColours[i % bulbColours.length]
            })
        );

        bulb.position.copy(p);
        scene.add(bulb);
    }
}

/* ================= MARIGOLD GARLANDS ================= */

for (let z = 12; z > -55; z -= 8) {

    for (const side of [-1, 1]) {

        for (let i = 0; i < 12; i++) {

            sphere(
                scene,
                side * 5.3,
                4.7 - Math.sin(i / 11 * Math.PI) * 0.6,
                z + i * 0.17,
                0.105,
                makeMaterial("#f18b20")
            );
        }
    }
}

/* ================= DISTANT TEMPLE ================= */

const temple = new THREE.Group();

temple.position.set(0, 0, -62);
scene.add(temple);

box(
    temple, 0, 1.5, 0,
    5, 3, 3,
    makeMaterial("#bd8247")
);

box(
    temple, 0, 3.1, 0,
    5.8, 0.3, 3.7,
    materials.gold
);

const templeRoof = new THREE.Mesh(
    new THREE.ConeGeometry(2, 3, 6),
    makeMaterial("#e5a64e")
);

templeRoof.position.y = 4.6;
temple.add(templeRoof);

const templeLight = new THREE.PointLight(
    0xffa43b, 4, 20
);

templeLight.position.set(0, 4, -62);
scene.add(templeLight);

/* ================= TRADITIONAL CLAY DIYAS ================= */

const diyaTargets = [];
const diyaGroups = [];

function createDiya(x, z, index) {

    const diya = new THREE.Group();

    diya.position.set(x, 0.12, z);
    scene.add(diya);

    const clay = new THREE.MeshStandardMaterial({
        color: "#a44d27",
        roughness: 0.75
    });

    const rimMaterial = new THREE.MeshStandardMaterial({
        color: "#d47b43",
        roughness: 0.65
    });

    const profile = [
        new THREE.Vector2(0, 0.015),
        new THREE.Vector2(0.10, 0.015),
        new THREE.Vector2(0.18, 0.04),
        new THREE.Vector2(0.25, 0.09),
        new THREE.Vector2(0.30, 0.16),
        new THREE.Vector2(0.32, 0.19),
        new THREE.Vector2(0.30, 0.21),
        new THREE.Vector2(0.27, 0.17),
        new THREE.Vector2(0.22, 0.11),
        new THREE.Vector2(0.14, 0.07),
        new THREE.Vector2(0, 0.07)
    ];

    const bowl = new THREE.Mesh(
        new THREE.LatheGeometry(profile, 48),
        clay
    );

    bowl.scale.set(1, 0.85, 0.88);
    bowl.castShadow = true;
    diya.add(bowl);

    const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.30, 0.035, 12, 48),
        rimMaterial
    );

    rim.scale.set(1, 0.85, 0.88);
    rim.position.y = 0.16;
    diya.add(rim);

    const oil = new THREE.Mesh(
        new THREE.CircleGeometry(0.23, 40),
        new THREE.MeshStandardMaterial({
            color: "#3d210c",
            roughness: 0.25,
            metalness: 0.15
        })
    );

    oil.rotation.x = -Math.PI / 2;
    oil.position.y = 0.105;
    diya.add(oil);

    const wick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.025, 0.12, 12),
        makeMaterial("#21150d")
    );

    wick.position.set(0.08, 0.19, 0);
    wick.rotation.z = -0.3;
    diya.add(wick);

    const flame = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 24, 20),
        new THREE.MeshBasicMaterial({
            color: "#ffae22"
        })
    );

    flame.scale.set(0.55, 1.8, 0.55);
    flame.position.set(0.08, 0.32, 0);
    flame.visible = false;
    diya.add(flame);

    const innerFlame = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 12),
        new THREE.MeshBasicMaterial({
            color: "#fff3a1"
        })
    );

    innerFlame.position.set(0.08, 0.31, 0);
    innerFlame.visible = false;
    diya.add(innerFlame);

    const glow = new THREE.PointLight(0xffa02b, 0, 6);
    glow.position.set(0.08, 0.48, 0);
    diya.add(glow);

    // Invisible clickable area

    const hit = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 16, 12),
        new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0,
            depthWrite: false
        })
    );

    hit.position.y = 0.25;
    hit.userData.diya = diya;
    diya.add(hit);

    diya.userData = {
        lit: false,
        flame,
        innerFlame,
        glow,
        index
    };

    diyaTargets.push(hit);
    diyaGroups.push(diya);

    return diya;
}

/* ================= DIYA PLACEMENT ================= */

const diyaLocations = [
    [-3.25, 7],
    [3.25, 4],
    [-3.25, -1],
    [3.25, -4],
    [-3.25, -9],
    [3.25, -12],
    [-3.25, -17],
    [3.25, -20],
    [-3.25, -25],
    [3.25, -28],
    [-3.25, -33],
    [3.25, -36],
    [-3.25, -41],
    [3.25, -44],
    [-3.25, -49]
];

diyaLocations.forEach(([x, z], index) => {
    createDiya(x, z, index);
});

/* ================= GOLDEN NAVIGATION ARROW ================= */

const navigationArrow = new THREE.Group();
scene.add(navigationArrow);

const arrowMaterial = new THREE.MeshBasicMaterial({
    color: "#ffc13b"
});

for (let i = 0; i < 3; i++) {

    const chevron = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.65, 3),
        arrowMaterial
    );

    chevron.rotation.x = Math.PI / 2;
    chevron.position.set(0, 0.55, i * 0.55);

    navigationArrow.add(chevron);
}

const arrowLight = new THREE.PointLight(
    0xffb52d, 2, 5
);

arrowLight.position.set(0, 0.8, 0);
navigationArrow.add(arrowLight);

navigationArrow.visible = false;

function updateNavigationArrow() {

    const nextTarget = diyaTargets.find(
        target => !target.userData.diya.userData.lit
    );

    if (!nextTarget) {
        navigationArrow.visible = false;
        return;
    }

    const diya = nextTarget.userData.diya;

    navigationArrow.position.set(
        diya.position.x,
        0.05 + Math.sin(performance.now() * 0.003) * 0.12,
        diya.position.z
    );

    const dx = camera.position.x - diya.position.x;
    const dz = camera.position.z - diya.position.z;

    navigationArrow.rotation.y = Math.atan2(dx, dz);
}

/* ================= PLAYER CONTROLS ================= */

const keys = {};

let yaw = 0;
let pitch = 0;

let dragging = false;
let lastX = 0;
let lastY = 0;

canvas.style.touchAction = "none";
canvas.style.cursor = "grab";

canvas.addEventListener("pointerdown", event => {

    if (event.button !== 0) return;

    dragging = true;

    lastX = event.clientX;
    lastY = event.clientY;

    canvas.style.cursor = "grabbing";

    canvas.setPointerCapture(event.pointerId);
});

window.addEventListener("pointermove", event => {

    if (!dragging) return;

    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;

    yaw -= dx * 0.004;
    pitch -= dy * 0.004;

    pitch = THREE.MathUtils.clamp(
        pitch, -1.45, 1.45
    );

    lastX = event.clientX;
    lastY = event.clientY;
});

window.addEventListener("pointerup", () => {

    dragging = false;
    canvas.style.cursor = "grab";
});

window.addEventListener("pointercancel", () => {

    dragging = false;
    canvas.style.cursor = "grab";
});

window.addEventListener("keydown", event => {
    keys[event.key.toLowerCase()] = true;
});

window.addEventListener("keyup", event => {
    keys[event.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {

    Object.keys(keys).forEach(key => {
        keys[key] = false;
    });
});

/* ================= PLAYER MOVEMENT ================= */

function updatePlayer(delta) {

    const speed = 5.2 * delta;

    const forward = new THREE.Vector3(
        -Math.sin(yaw),
        0,
        -Math.cos(yaw)
    );

    const right = new THREE.Vector3(
        Math.cos(yaw),
        0,
        -Math.sin(yaw)
    );

    if (keys.w) {
        camera.position.addScaledVector(forward, speed);
    }

    if (keys.s) {
        camera.position.addScaledVector(forward, -speed);
    }

    if (keys.a) {
        camera.position.addScaledVector(right, -speed);
    }

    if (keys.d) {
        camera.position.addScaledVector(right, speed);
    }

    camera.position.x = THREE.MathUtils.clamp(
        camera.position.x, -3.65, 3.65
    );

    camera.position.z = THREE.MathUtils.clamp(
        camera.position.z, -56, 18
    );

    camera.position.y = 1.7;

    camera.rotation.order = "YXZ";
    camera.rotation.set(pitch, yaw, 0);
}

/* ================= END OF PART 1 ================= */
/* ================= AUDIO SYSTEM ================= */

let audioContext = null;
let masterVolume = 0.35;
let soundEnabled = true;

function initAudio() {
    if (!audioContext) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }
}

function playTone(
    frequency = 440,
    duration = 0.2,
    type = "sine",
    volume = 0.15
) {
    if (!soundEnabled) return;

    initAudio();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(
        volume * masterVolume,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

function playSuccessSound() {
    playTone(523, 0.15);
    setTimeout(() => playTone(659, 0.15), 130);
    setTimeout(() => playTone(784, 0.3), 260);
}

function playDiyaSound() {
    playTone(700, 0.12, "sine", 0.12);
    setTimeout(() => playTone(950, 0.2, "sine", 0.1), 90);
}

function playFireworkSound() {
    playTone(100, 0.35, "sawtooth", 0.2);
    setTimeout(() => playTone(620, 0.25, "triangle", 0.15), 200);
}

/* ================= SOUND BUTTON ================= */

const soundButton = get("sound-toggle");

if (soundButton) {
    soundButton.addEventListener("click", () => {
        soundEnabled = !soundEnabled;

        soundButton.textContent = soundEnabled
            ? "🔊 Sound On"
            : "🔇 Sound Off";

        if (soundEnabled) {
            initAudio();
            playTone(600, 0.12);
        }
    });
}

/* ================= LANGUAGE SYSTEM ================= */

let currentLanguage = "en";

const translations = {
    en: {
        welcome: "Welcome to BHIMAPURAM",
        enter: "Enter BHIMAPURAM",
        diya: "Light the Diyas",
        rangoli: "Rangoli Creator",
        crackers: "Digital Crackers",
        powercut: "Power Cut Challenge",
        restoration: "Restore Power & Grand Finale",
        back: "← Back to Home",
        playAgain: "Play Again",
        completed: "Mission Completed!",
        congratulations: "Congratulations!",
        points: "Points Earned",
        time: "Time Taken",
        lightDiyas: "Light all 15 neighbourhood diyas.",
        rangoliDescription: "Create a beautiful Diwali rangoli.",
        crackersDescription: "Try all four virtual fireworks.",
        controls: "GAME CONTROLS",
        forward: "Move Forward",
        backward: "Move Backward",
        left: "Move Left",
        right: "Move Right",
        look: "Look Around",
        click: "Click a diya to light it",
        select: "Select a game to begin!",
        start: "Start Challenge",
        choosePattern: "Choose a Rangoli Pattern",
        flower: "Flower",
        mandala: "Mandala",
        star: "Star",
        clear: "Clear",
        finish: "Complete Rangoli",
        sparkler: "Sparkler",
        fountain: "Fountain",
        rocket: "Rocket",
        balloon: "Sky Balloon",
        launch: "Launch Firework",
        notification: "Challenge completed!",
        lightAll: "Light all the diyas first!",
        drawFirst: "Create your rangoli first!",
        useAll: "Try all four fireworks first!"
    },

    hi: {
        welcome: "BHIMAPURAM में आपका स्वागत है",
        enter: "BHIMAPURAM में प्रवेश करें",
        diya: "दीये जलाएँ",
        rangoli: "रंगोली बनाएँ",
        crackers: "डिजिटल पटाखे",
        powercut: "बिजली कटौती चुनौती",
        restoration: "बिजली बहाल करें और उत्सव मनाएँ",
        back: "← होम पर वापस जाएँ",
        playAgain: "फिर से खेलें",
        completed: "मिशन पूरा हुआ!",
        congratulations: "बधाई हो!",
        points: "अर्जित अंक",
        time: "समय",
        lightDiyas: "पड़ोस के सभी 15 दीये जलाएँ।",
        rangoliDescription: "एक सुंदर दिवाली रंगोली बनाएँ।",
        crackersDescription: "चारों डिजिटल आतिशबाज़ी आज़माएँ।",
        controls: "खेल नियंत्रण",
        forward: "आगे जाएँ",
        backward: "पीछे जाएँ",
        left: "बाएँ जाएँ",
        right: "दाएँ जाएँ",
        look: "चारों ओर देखें",
        click: "दीया जलाने के लिए उस पर क्लिक करें",
        select: "शुरू करने के लिए खेल चुनें!",
        start: "चुनौती शुरू करें",
        choosePattern: "रंगोली का डिज़ाइन चुनें",
        flower: "फूल",
        mandala: "मंडला",
        star: "तारा",
        clear: "साफ़ करें",
        finish: "रंगोली पूरी करें",
        sparkler: "फुलझड़ी",
        fountain: "अनार",
        rocket: "रॉकेट",
        balloon: "आकाश गुब्बारा",
        launch: "आतिशबाज़ी चलाएँ",
        notification: "चुनौती पूरी हुई!",
        lightAll: "पहले सभी दीये जलाएँ!",
        drawFirst: "पहले अपनी रंगोली बनाएँ!",
        useAll: "पहले चारों आतिशबाज़ी आज़माएँ!"
    }
};

function translate(key) {
    return translations[currentLanguage]?.[key]
        || translations.en[key]
        || key;
}

function updateLanguage(language) {

    currentLanguage = language;

    document.querySelectorAll("[data-translate]").forEach(element => {

        const key = element.dataset.translate;

        element.textContent = translate(key);
    });

    document.querySelectorAll(".language-button").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.language === language
        );
    });

    updateControlLabels();
}

document.querySelectorAll(".language-button").forEach(button => {

    button.addEventListener("click", () => {
        updateLanguage(button.dataset.language);
    });
});

function updateControlLabels() {

    const controls = get("movement-guide");

    if (!controls) return;

    controls.innerHTML = `
        <h3>${translate("controls")}</h3>
        <p><b>W</b> – ${translate("forward")}</p>
        <p><b>S</b> – ${translate("backward")}</p>
        <p><b>A</b> – ${translate("left")}</p>
        <p><b>D</b> – ${translate("right")}</p>
        <p>🖱️ – ${translate("look")}</p>
        <p>🪔 – ${translate("click")}</p>
    `;
}

/* ================= NOTIFICATIONS ================= */

let notificationTimeout = null;

function notify(message, duration = 2500) {

    const element = get("game-notification");

    if (!element) return;

    element.textContent = message;
    element.classList.remove("hidden");

    clearTimeout(notificationTimeout);

    notificationTimeout = setTimeout(() => {
        element.classList.add("hidden");
    }, duration);
}

/* ================= GAME SCREEN MANAGEMENT ================= */

const allGameScreens = [
    "welcome-screen",
    "first-mission-screen",
    "gameplay-ui",
    "neighbourhood-screen",
    "rangoli-screen",
    "fireworks-screen",
    "blackout-screen",
    "restoration-screen",
    "celebration-screen"
];

function hideAllScreens() {

    allGameScreens.forEach(id => hide(id));

    hideCompletionScreen();
}

function showHome() {

    hideAllScreens();

    show("welcome-screen");

    activeChallenge = null;
    challengeStartedAt = 0;

    navigationArrow.visible = false;

    stopFireworks();
}

function addBackHomeButton(screenId) {

    const screen = get(screenId);

    if (!screen) return;

    if (screen.querySelector("[data-back-home]")) return;

    const button = document.createElement("button");

    button.textContent = translate("back");
    button.dataset.backHome = "true";
    button.className = "back-home-button";

    button.style.position = "absolute";
    button.style.top = "18px";
    button.style.left = "18px";
    button.style.zIndex = "1000";

    button.addEventListener("click", showHome);

    screen.appendChild(button);
}

/* ================= CHALLENGE SCORING ================= */

let activeChallenge = null;
let challengeStartedAt = 0;

let usedFireworkTypes = new Set();

function startChallenge(name) {

    activeChallenge = name;
    challengeStartedAt = performance.now();

    hideCompletionScreen();
}

function getElapsedTime() {

    if (!challengeStartedAt) return "00:00";

    const seconds = Math.floor(
        (performance.now() - challengeStartedAt) / 1000
    );

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
        remainingSeconds
    ).padStart(2, "0")}`;
}

/* ================= COMPLETION SCREEN ================= */

function hideCompletionScreen() {

    const existing = document.getElementById(
        "challenge-completion-screen"
    );

    if (existing) existing.remove();
}

function completeChallenge(name, points, maximumPoints) {

    if (activeChallenge !== name) return;

    const elapsed = getElapsedTime();

    hideCompletionScreen();

    const panel = document.createElement("div");

    panel.id = "challenge-completion-screen";

    panel.style.cssText = `
        position:fixed;
        inset:0;
        z-index:99999;
        display:flex;
        align-items:center;
        justify-content:center;
        background:rgba(4,8,22,0.92);
        backdrop-filter:blur(12px);
        padding:20px;
        color:white;
        font-family:Arial,sans-serif;
    `;

    const challengeNames = {
        diyas: translate("diya"),
        rangoli: translate("rangoli"),
        crackers: translate("crackers")
    };

    panel.innerHTML = `
        <div style="
            width:min(460px,95vw);
            padding:35px 25px;
            text-align:center;
            border:1px solid #f6c36c;
            border-radius:22px;
            background:linear-gradient(145deg,#18233f,#321c35);
            box-shadow:0 0 50px rgba(255,174,55,.25);
        ">
            <div style="font-size:48px;">🏆</div>

            <h1 style="color:#ffd477;margin:12px 0;">
                ${translate("congratulations")}
            </h1>

            <h2>${challengeNames[name]}</h2>

            <h3 style="color:#76edaa;">
                ${translate("completed")}
            </h3>

            <div style="
                display:flex;
                justify-content:space-around;
                gap:12px;
                margin:25px 0;
            ">
                <div>
                    <div style="font-size:13px;color:#bbb;">
                        ${translate("points")}
                    </div>
                    <strong style="font-size:28px;color:#ffd477;">
                        ${points}/${maximumPoints}
                    </strong>
                </div>

                <div>
                    <div style="font-size:13px;color:#bbb;">
                        ${translate("time")}
                    </div>
                    <strong style="font-size:28px;color:#ffd477;">
                        ${elapsed}
                    </strong>
                </div>
            </div>

            <button id="completion-play-again"
                style="
                    padding:12px 22px;
                    margin:6px;
                    border:0;
                    border-radius:10px;
                    background:#f3b84e;
                    color:#24162a;
                    font-weight:bold;
                    cursor:pointer;
                ">
                ${translate("playAgain")}
            </button>

            <button id="completion-back-home"
                style="
                    padding:12px 22px;
                    margin:6px;
                    border:1px solid #f3b84e;
                    border-radius:10px;
                    background:transparent;
                    color:white;
                    font-weight:bold;
                    cursor:pointer;
                ">
                ${translate("back")}
            </button>
        </div>
    `;

    document.body.appendChild(panel);

    playSuccessSound();

    get("completion-play-again").addEventListener("click", () => {
        openGame(name);
    });

    get("completion-back-home").addEventListener("click", showHome);
}

/* ================= DIYA GAME ================= */

let litDiyas = 0;
let diyaGameActive = false;

function resetDiyas() {

    litDiyas = 0;

    diyaGroups.forEach(diya => {

        diya.userData.lit = false;
        diya.userData.flame.visible = false;
        diya.userData.innerFlame.visible = false;
        diya.userData.glow.intensity = 0;
    });

    const count = get("diya-count");

    if (count) count.textContent = "0";

    const counter = get("diya-counter");

    if (counter) counter.textContent = "0 / 15";
}

function lightDiya(diya) {

    if (!diya || diya.userData.lit) return;

    diya.userData.lit = true;

    diya.userData.flame.visible = true;
    diya.userData.innerFlame.visible = true;
    diya.userData.glow.intensity = 2.2;

    litDiyas++;

    const count = get("diya-count");
    if (count) count.textContent = litDiyas;

    const counter = get("diya-counter");
    if (counter) counter.textContent = `${litDiyas} / 15`;

    playDiyaSound();

    notify(`🪔 ${litDiyas} / 15 diyas lit`);

    if (litDiyas === 15) {

        diyaGameActive = false;

        navigationArrow.visible = false;

        setTimeout(() => {
            completeChallenge("diyas", 25, 25);
        }, 700);
    }
}

/* ================= DIYA CLICK INTERACTION ================= */

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

canvas.addEventListener("click", event => {

    if (!diyaGameActive) return;
    if (dragging) return;

    const rect = canvas.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const intersections = raycaster.intersectObjects(
        diyaTargets,
        false
    );

    if (intersections.length > 0) {

        const target = intersections[0].object;
        const diya = target.userData.diya;

        lightDiya(diya);
    }
});

/* ================= END OF PART 2 ================= */
/* ================= RANGOLI CREATOR ================= */
/* ================= RANGOLI CREATOR ================= */

let rangoliPattern = "flower";
let rangoliColour = "#ff4b91";
let rangoliDrawing = false;
let rangoliHasPaint = false;
let rangoliMarks = 10;

const rangoliCanvas = get("rangoli-canvas");
const rangoliContext = rangoliCanvas
    ? rangoliCanvas.getContext("2d")
    : null;

if (rangoliCanvas) {
    rangoliCanvas.width = 600;
    rangoliCanvas.height = 600;
}

/* ================= DRAW SELECTED DESIGN ================= */

function drawRangoliGuide() {

    if (!rangoliContext) return;

    const ctx = rangoliContext;
    const center = 300;

    ctx.clearRect(0, 0, 600, 600);

    const gradient = ctx.createRadialGradient(
        center, center, 20,
        center, center, 300
    );

    gradient.addColorStop(0, "#392044");
    gradient.addColorStop(1, "#100b20");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 600, 600);

    ctx.save();
    ctx.translate(center, center);

    ctx.strokeStyle = "rgba(255,220,160,0.65)";
    ctx.lineWidth = 2.5;

    // FLOWER DESIGN

    if (rangoliPattern === "flower") {

        for (let i = 0; i < 8; i++) {

            ctx.save();
            ctx.rotate(i * Math.PI / 4);

            ctx.beginPath();
            ctx.ellipse(0, -105, 35, 95, 0, 0, Math.PI * 2);
            ctx.stroke();

            ctx.restore();
        }

        ctx.beginPath();
        ctx.arc(0, 0, 35, 0, Math.PI * 2);
        ctx.stroke();
    }

    // MANDALA DESIGN

    else if (rangoliPattern === "mandala") {

        for (let radius = 35; radius <= 220; radius += 35) {

            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.stroke();
        }

        for (let i = 0; i < 24; i++) {

            ctx.save();
            ctx.rotate(i * Math.PI / 12);

            ctx.beginPath();
            ctx.ellipse(0, -130, 22, 65, 0, 0, Math.PI * 2);
            ctx.stroke();

            ctx.restore();
        }
    }

    // STAR DESIGN

    else if (rangoliPattern === "star") {

        ctx.beginPath();

        for (let i = 0; i < 16; i++) {

            const radius = i % 2 === 0 ? 220 : 85;
            const angle = -Math.PI / 2 + i * Math.PI / 8;

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -100);
        ctx.lineTo(100, 0);
        ctx.lineTo(0, 100);
        ctx.lineTo(-100, 0);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 35, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.restore();
}

/* ================= PATTERN BUTTONS ================= */

document.querySelectorAll("[data-pattern]").forEach(button => {

    button.addEventListener("click", () => {

        rangoliPattern = button.dataset.pattern;

        rangoliHasPaint = false;
        rangoliMarks = 10;

        document.querySelectorAll("[data-pattern]").forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.pattern === rangoliPattern
            );
        });

        drawRangoliGuide();

        notify(`${rangoliPattern.toUpperCase()} pattern selected!`);
    });
});

/* ================= COLOUR SELECTION ================= */

document.querySelectorAll("[data-colour]").forEach(button => {

    button.addEventListener("click", () => {

        rangoliColour = button.dataset.colour;

        document.querySelectorAll("[data-colour]").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
    });
});

/* ================= DRAW RANGOLI ================= */

function drawRangoliPoint(x, y) {

    const ctx = rangoliContext;

    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = rangoliColour;
    ctx.shadowColor = rangoliColour;
    ctx.shadowBlur = 12;

    if (rangoliPattern === "flower") {

        for (let i = 0; i < 8; i++) {

            ctx.save();
            ctx.rotate(i * Math.PI / 4);

            ctx.beginPath();
            ctx.ellipse(0, -13, 7, 17, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }

    } else if (rangoliPattern === "mandala") {

        for (let i = 0; i < 12; i++) {

            ctx.save();
            ctx.rotate(i * Math.PI / 6);

            ctx.beginPath();
            ctx.arc(0, -14, 6, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }

    } else {

        for (let i = 0; i < 4; i++) {

            ctx.save();
            ctx.rotate(i * Math.PI / 2);

            ctx.beginPath();
            ctx.moveTo(0, -20);
            ctx.lineTo(9, 0);
            ctx.lineTo(0, 20);
            ctx.lineTo(-9, 0);
            ctx.closePath();
            ctx.fill();

            ctx.restore();
        }
    }

    ctx.restore();

    rangoliHasPaint = true;
    rangoliMarks = Math.min(20, rangoliMarks + 0.15);
}

/* ================= CANVAS MOUSE EVENTS ================= */

if (rangoliCanvas) {

    rangoliCanvas.addEventListener("pointerdown", event => {

        rangoliDrawing = true;

        const rect = rangoliCanvas.getBoundingClientRect();

        drawRangoliPoint(
            (event.clientX - rect.left) * 600 / rect.width,
            (event.clientY - rect.top) * 600 / rect.height
        );

        rangoliCanvas.setPointerCapture(event.pointerId);
    });

    rangoliCanvas.addEventListener("pointermove", event => {

        if (!rangoliDrawing) return;

        const rect = rangoliCanvas.getBoundingClientRect();

        drawRangoliPoint(
            (event.clientX - rect.left) * 600 / rect.width,
            (event.clientY - rect.top) * 600 / rect.height
        );
    });

    rangoliCanvas.addEventListener("pointerup", () => {
        rangoliDrawing = false;
    });

    rangoliCanvas.addEventListener("pointercancel", () => {
        rangoliDrawing = false;
    });
}

/* ================= CLEAR RANGOLI ================= */

get("clear-rangoli")?.addEventListener("click", () => {

    rangoliHasPaint = false;
    rangoliMarks = 10;

    drawRangoliGuide();

    notify("Rangoli cleared!");
});

/* ================= COMPLETE RANGOLI ================= */

get("complete-rangoli")?.addEventListener("click", () => {

    if (!rangoliHasPaint) {
        notify(translate("drawFirst"));
        return;
    }

    completeChallenge(
        "rangoli",
        Math.min(20, Math.max(10, Math.round(rangoliMarks))),
        20
    );
});

/* ================= END RANGOLI ================= */

/* ================= DIGITAL CRACKERS ================= */

let fireworksRunning = false;
let selectedFirework = "sparkler";

let fireworksParticles = [];
let fireworksAnimationFrame = null;

const fireworksCanvas = get("fireworks-canvas");

let fireworksContext = null;

if (fireworksCanvas) {

    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;

    fireworksContext = fireworksCanvas.getContext("2d");
}

/* ================= FIREWORK SELECTION ================= */

document.querySelectorAll("[data-firework]").forEach(button => {

    button.addEventListener("click", () => {

        selectedFirework = button.dataset.firework;

        document.querySelectorAll("[data-firework]").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const labels = {
            sparkler: translate("sparkler"),
            fountain: translate("fountain"),
            rocket: translate("rocket"),
            skyburst: translate("balloon")
        };

        notify(`${labels[selectedFirework] || selectedFirework} selected`);
    });
});

/* ================= FIREWORK PARTICLE ================= */

function createParticle(x, y, colour, velocityX, velocityY, life = 1) {

    fireworksParticles.push({
        x,
        y,
        vx: velocityX,
        vy: velocityY,
        colour,
        life,
        size: Math.random() * 3 + 2,
        gravity: 0.035
    });
}

/* ================= SPARKLER ================= */

function createSparkler() {

    const x = fireworksCanvas.width * 0.5;
    const y = fireworksCanvas.height * 0.65;

    for (let i = 0; i < 55; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;

        createParticle(
            x,
            y,
            ["#ffd45e", "#fff3b0", "#ff922e"][i % 3],
            Math.cos(angle) * speed,
            Math.sin(angle) * speed,
            0.8
        );
    }
}

/* ================= FOUNTAIN ================= */

function createFountain() {

    const x = fireworksCanvas.width * 0.5;
    const y = fireworksCanvas.height * 0.82;

    for (let i = 0; i < 100; i++) {

        const angle = -Math.PI / 2 +
            (Math.random() - 0.5) * 1.25;

        const speed = Math.random() * 8 + 3;

        createParticle(
            x,
            y,
            ["#ffb347", "#ffdc72", "#fff0b3"][i % 3],
            Math.cos(angle) * speed,
            Math.sin(angle) * speed,
            1.5
        );
    }
}

/* ================= ROCKET ================= */

function createRocket() {

    const x = fireworksCanvas.width * (
        0.25 + Math.random() * 0.5
    );

    let y = fireworksCanvas.height * 0.85;

    const targetY = fireworksCanvas.height * (
        0.15 + Math.random() * 0.25
    );

    const rocket = {
        x,
        y,
        targetY,
        speed: 9,
        exploded: false
    };

    function moveRocket() {

        if (rocket.exploded || !fireworksRunning) return;

        rocket.y -= rocket.speed;

        createParticle(
            rocket.x,
            rocket.y,
            "#ffdf80",
            (Math.random() - 0.5) * 1.2,
            Math.random() * 2,
            0.45
        );

        if (rocket.y <= rocket.targetY) {

            rocket.exploded = true;

            for (let i = 0; i < 80; i++) {

                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 6 + 2;

                createParticle(
                    rocket.x,
                    rocket.y,
                    ["#ff5e75", "#ffd45e", "#8ee8ff"][i % 3],
                    Math.cos(angle) * speed,
                    Math.sin(angle) * speed,
                    1.5
                );
            }
        } else {
            requestAnimationFrame(moveRocket);
        }
    }

    moveRocket();
}

/* ================= SKY BALLOON ================= */

function createSkyBalloon() {

    const x = fireworksCanvas.width * (
        0.25 + Math.random() * 0.5
    );

    let y = fireworksCanvas.height * 0.8;

    const balloonColours = [
        "#ff6b9d",
        "#ffca5c",
        "#72d9ff",
        "#b58cff"
    ];

    const colour = balloonColours[
        Math.floor(Math.random() * balloonColours.length)
    ];

    const balloon = {
        x,
        y,
        colour,
        speed: 1.2 + Math.random() * 0.7
    };

    function moveBalloon() {

        if (!fireworksRunning) return;

        balloon.y -= balloon.speed;

        fireworksParticles.push({
            x: balloon.x,
            y: balloon.y,
            vx: 0,
            vy: 0,
            colour: balloon.colour,
            life: 0.9,
            size: 10,
            gravity: 0,
            balloon: true
        });

        if (balloon.y > -30) {
            requestAnimationFrame(moveBalloon);
        }
    }

    moveBalloon();
}

/* ================= FIREWORK LAUNCHER ================= */

function launchFirework() {

    if (!fireworksCanvas || !fireworksContext) return;

    fireworksRunning = true;

    usedFireworkTypes.add(selectedFirework);

    switch (selectedFirework) {

        case "sparkler":
            createSparkler();
            break;

        case "fountain":
            createFountain();
            break;

        case "rocket":
            createRocket();
            break;

        case "skyburst":
            createSkyBalloon();
            break;
    }

    playFireworkSound();

    startFireworksAnimation();

    notify(
        `${usedFireworkTypes.size} / 4 fireworks tried`
    );

    if (usedFireworkTypes.size === 4) {

        setTimeout(() => {

            if (activeChallenge === "crackers") {
                completeChallenge("crackers", 20, 20);
            }

        }, 1500);
    }
}

/* ================= FIREWORK ANIMATION ================= */

function startFireworksAnimation() {

    if (fireworksAnimationFrame) return;

    function animate() {

        if (!fireworksRunning) {
            fireworksAnimationFrame = null;
            return;
        }

        fireworksContext.clearRect(
            0,
            0,
            fireworksCanvas.width,
            fireworksCanvas.height
        );

        fireworksParticles = fireworksParticles.filter(
            particle => particle.life > 0
        );

        for (const particle of fireworksParticles) {

            particle.x += particle.vx;
            particle.y += particle.vy;

            particle.vy += particle.gravity;

            particle.life -= 0.012;

            fireworksContext.globalAlpha = Math.max(
                0,
                particle.life
            );

            if (particle.balloon) {

                fireworksContext.fillStyle = particle.colour;

                fireworksContext.beginPath();

                fireworksContext.ellipse(
                    particle.x,
                    particle.y,
                    particle.size * 0.65,
                    particle.size,
                    0,
                    0,
                    Math.PI * 2
                );

                fireworksContext.fill();

                fireworksContext.strokeStyle = "#fff";
                fireworksContext.beginPath();

                fireworksContext.moveTo(
                    particle.x,
                    particle.y + particle.size
                );

                fireworksContext.lineTo(
                    particle.x,
                    particle.y + particle.size + 13
                );

                fireworksContext.stroke();

            } else {

                fireworksContext.fillStyle = particle.colour;

                fireworksContext.beginPath();

                fireworksContext.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );

                fireworksContext.fill();
            }
        }

        fireworksContext.globalAlpha = 1;

        fireworksAnimationFrame =
            requestAnimationFrame(animate);
    }

    animate();
}

/* ================= FIREWORK BUTTON ================= */

const launchFireworkButton = get("launch-firework");

if (launchFireworkButton) {
    launchFireworkButton.addEventListener(
        "click",
        launchFirework
    );
}

/* ================= STOP FIREWORKS ================= */

function stopFireworks() {

    fireworksRunning = false;

    if (fireworksAnimationFrame) {
        cancelAnimationFrame(fireworksAnimationFrame);
        fireworksAnimationFrame = null;
    }

    fireworksParticles = [];

    if (fireworksContext) {
        fireworksContext.clearRect(
            0,
            0,
            fireworksCanvas.width,
            fireworksCanvas.height
        );
    }
}

/* ================= END OF PART 3 ================= */
/* ================= GAME NAVIGATION ================= */

function closeAllGames() {

    allGameScreens.forEach(id => hide(id));

    hideCompletionScreen();

    diyaGameActive = false;

    navigationArrow.visible = false;

    stopFireworks();

    rangoliDrawing = false;
}

/* ================= OPEN SELECTED GAME ================= */

function openGame(gameName) {

    closeAllGames();

    activeChallenge = gameName;

    startChallenge(gameName);

    switch (gameName) {

        /* ---------- DIYA CHALLENGE ---------- */

        case "diyas":

            resetDiyas();

            diyaGameActive = true;

            show("gameplay-ui");

            navigationArrow.visible = true;

            camera.position.set(0, 1.7, 13);
            yaw = 0;
            pitch = 0;

            notify(
                "🪔 Light all 15 diyas by clicking on them!"
            );

            addBackHomeButton("gameplay-ui");

            break;

        /* ---------- RANGOLI CHALLENGE ---------- */

        case "rangoli":

            show("rangoli-screen");

            rangoliHasPaint = false;
            rangoliMarks = 10;

            drawRangoliGuide();

            addBackHomeButton("rangoli-screen");

            notify(
                "🎨 Create your beautiful Diwali rangoli!"
            );

            break;

        /* ---------- DIGITAL CRACKERS ---------- */

        case "crackers":

            show("fireworks-screen");

            usedFireworkTypes.clear();

            stopFireworks();

            addBackHomeButton("fireworks-screen");

            notify(
                "🎆 Try all four types of virtual fireworks!"
            );

            break;
            /* ---------- POWER CUT CHALLENGE ---------- */

case "powercut":

    startPowerPuzzle();

    break;


/* ---------- RESTORE POWER ---------- */

case "restoration":

    startPowerPuzzle();

    break;


default:

    showHome();

    notify("Game not available yet.");

    break;

       
    }
}

/* ================= HOME PAGE GAME CARDS ================= */

document.querySelectorAll("[data-open-game]").forEach(card => {

    card.addEventListener("click", () => {

        const gameName = card.dataset.openGame;

        openGame(gameName);
    });
});

/* ================= ENTER BHIMAPURAM ================= */

const enterButton = get("enter-hometown-button");

if (enterButton) {

    enterButton.addEventListener("click", () => {

        hide("welcome-screen");

        show("first-mission-screen");

        initAudio();

        playTone(523, 0.2);

        notify("Welcome to BHIMAPURAM!");
    });
}

/* ================= FIRST MISSION BUTTON ================= */

const beginMissionButton = get("begin-first-mission");

if (beginMissionButton) {

    beginMissionButton.addEventListener("click", () => {

        openGame("diyas");
    });
}

/* ================= BACK HOME BUTTONS ================= */

document.querySelectorAll("[data-back-home]").forEach(button => {

    button.addEventListener("click", showHome);
});

/* ================= OPTIONAL GAME BUTTONS ================= */

// Keep the other game screens available for future development.
// They are not part of the three currently playable challenges.

const neighbourhoodButton = get("start-neighbourhood-mission");

if (neighbourhoodButton) {

    neighbourhoodButton.addEventListener("click", () => {
        openGame("diyas");
    });
}

/* ================= RANGOLI SCREEN RESET ================= */

function resetRangoli() {

    rangoliHasPaint = false;
    rangoliMarks = 10;

    drawRangoliGuide();
}

/* ================= FIREWORK SCREEN RESET ================= */

function resetCrackers() {

    usedFireworkTypes.clear();

    stopFireworks();

    selectedFirework = "sparkler";

    document.querySelectorAll("[data-firework]").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.firework === "sparkler"
        );
    });
}

/* ================= FULLSCREEN ================= */

const fullscreenButton = get("fullscreen-button");

if (fullscreenButton) {

    fullscreenButton.addEventListener("click", async () => {

        try {

            if (!document.fullscreenElement) {

                await document.documentElement.requestFullscreen();

                fullscreenButton.textContent = "⛶ Exit Fullscreen";

            } else {

                await document.exitFullscreen();

                fullscreenButton.textContent = "⛶ Fullscreen";
            }

        } catch (error) {

            console.warn("Fullscreen is not available:", error);
        }
    });
}

document.addEventListener("fullscreenchange", () => {

    if (!document.fullscreenElement && fullscreenButton) {
        fullscreenButton.textContent = "⛶ Fullscreen";
    }
});

/* ================= WINDOW RESIZE ================= */

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    if (fireworksCanvas) {

        fireworksCanvas.width = window.innerWidth;
        fireworksCanvas.height = window.innerHeight;
    }
});

/* ================= INITIAL UI SETUP ================= */

updateLanguage("en");

updateControlLabels();

hideCompletionScreen();

hide("first-mission-screen");
hide("gameplay-ui");
hide("neighbourhood-screen");
hide("rangoli-screen");
hide("fireworks-screen");
hide("blackout-screen");
hide("restoration-screen");
hide("celebration-screen");

show("welcome-screen");

/* ================= END OF PART 4 ================= */
/* ================= MAIN ANIMATION LOOP ================= */

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    if (diyaGameActive) {
        updatePlayer(delta);
        updateNavigationArrow();
    }

    const time = performance.now() * 0.001;

    diyaGroups.forEach(diya => {

        if (!diya.userData.lit) return;

        diya.userData.flame.scale.x =
            0.55 + Math.sin(time * 8) * 0.08;

        diya.userData.flame.scale.y =
            1.8 + Math.sin(time * 11) * 0.15;

        diya.userData.glow.intensity =
            2 + Math.sin(time * 7) * 0.4;
    });

    renderer.render(scene, camera);
}

animate();

/* =====================================================
   BHIMAPURAM — POWER CUT & GRAND FINALE
===================================================== */

let powerConnections = 0;
let selectedPowerLeft = null;
let selectedPowerRight = null;
let powerPuzzleSolved = false;
let powerHintIndex = 0;

const powerPairs = [
    { left: "3 + 2", right: "9 - 4", answer: 5 },
    { left: "8 - 3", right: "2 + 3", answer: 5 },
    { left: "4 × 2", right: "12 - 4", answer: 8 },
    { left: "18 ÷ 3", right: "3 × 2", answer: 6 },
    { left: "15 - 7", right: "4 + 4", answer: 8 }
];

const powerHints = [
    "Hint 1: Calculate both expressions before connecting.",
    "Hint 2: 3 + 2 and 9 - 4 have the same answer.",
    "Hint 3: Remember multiplication and division rules.",
    "Hint 4: Check the remaining expressions carefully."
];

let powerMatched = new Set();

function createVillageBackground() {

    let houses = "";

    const colours = [
        "#b54c65", "#d18a3d", "#367f91",
        "#7c579d", "#47865c", "#bd7147",
        "#416eaa", "#a64d76"
    ];

    for (let i = 0; i < 8; i++) {

        const x = i * 155 - 30;
        const colour = colours[i];

        houses += `
        <g transform="translate(${x},${100 + (i % 2) * 35})">

            <rect x="0" y="65" width="135" height="170"
                fill="${colour}" stroke="#d6a36b" stroke-width="3"/>

            <path d="M-12 65 L67 -5 L147 65 Z"
                fill="#54312d" stroke="#e4b16c" stroke-width="4"/>

            <rect x="48" y="155" width="40" height="80"
                rx="18" fill="#251820" stroke="#d6aa70" stroke-width="4"/>

            <rect class="village-window" x="15" y="95"
                width="35" height="42" rx="12"/>

            <rect class="village-window" x="85" y="95"
                width="35" height="42" rx="12"/>

            <rect x="5" y="235" width="125" height="8"
                fill="#d5a16b"/>

            <circle class="village-bulb" cx="67" cy="48" r="5"/>

        </g>`;
    }

    return `
    <svg id="village-svg"
        viewBox="0 0 1200 430"
        preserveAspectRatio="xMidYMax slice"
        style="width:100%;height:100%;">

        <defs>
            <linearGradient id="villageNight" x2="0" y2="1">
                <stop stop-color="#10182f"/>
                <stop offset="1" stop-color="#29203a"/>
            </linearGradient>

            <filter id="villageGlow">
                <feGaussianBlur stdDeviation="8"/>
            </filter>
        </defs>

        <rect width="1200" height="430" fill="url(#villageNight)"/>

        <circle cx="950" cy="70" r="35" fill="#d9c6a0" opacity=".4"/>

        ${houses}

        <path d="M0 370 L1200 370 L1200 430 L0 430 Z"
            fill="#29262d"/>

        <path d="M0 385 Q600 350 1200 385"
            fill="none" stroke="#d0a56c" stroke-width="3"/>

        <g id="village-decoration">
            <path d="M0 80 Q600 170 1200 80"
                fill="none" stroke="#51402d" stroke-width="3"/>

            ${Array.from({length:25}, (_,i) => `
                <circle class="village-string-light"
                    cx="${i*50}" cy="${80 + Math.sin(i/24*Math.PI)*90}"
                    r="5"/>
            `).join("")}
        </g>

        <g id="village-streetlights">
            ${[130,360,600,840,1070].map(x => `
                <g transform="translate(${x},0)">
                    <path d="M0 210 V350" stroke="#6d6254" stroke-width="7"/>
                    <path d="M-18 210 H18" stroke="#6d6254" stroke-width="7"/>
                    <circle class="village-street-bulb"
                        cx="0" cy="205" r="12"/>
                </g>
            `).join("")}
        </g>

    </svg>`;
}

function startPowerPuzzle() {

    powerConnections = 0;
    selectedPowerLeft = null;
    selectedPowerRight = null;
    powerPuzzleSolved = false;
    powerHintIndex = 0;
    powerMatched.clear();

    document.getElementById("power-puzzle-screen")?.remove();
    document.getElementById("power-puzzle-style")?.remove();

    const screen = document.createElement("section");
    screen.id = "power-puzzle-screen";

    screen.style.cssText = `
        position:fixed;
        inset:0;
        z-index:5000;
        overflow-y:auto;
        background:#101323;
        color:white;
        font-family:Arial,sans-serif;
        text-align:center;
    `;

    screen.innerHTML = `

        <div id="village-background">
            ${createVillageBackground()}
            <div id="village-dark-overlay"></div>
        </div>

        <button id="power-back-home">← Back to Home</button>

        <main id="power-game-content">

            <h1>⚡ RESTORE THE MAGIC OF BHIMAPURAM ⚡</h1>

            <h2 id="power-status">
                OH NO! THE VILLAGE HAS LOST ITS POWER!
            </h2>

            <p>
                Solve the mathematical connections and bring
                every house back to life!
            </p>

            <div class="power-progress">
                ⚡ Connections:
                <strong id="power-progress">0 / 5</strong>
                &nbsp;&nbsp;
                🏠 Village:
                <strong id="power-lights">DARK</strong>
            </div>

            <div class="power-columns">

                <div>
                    <h3>LEFT CONNECTIONS</h3>
                    <div id="power-left-list"></div>
                </div>

                <div>
                    <h3>RIGHT CONNECTIONS</h3>
                    <div id="power-right-list"></div>
                </div>

            </div>

            <div class="power-hints">
                <h3>🧠 ELECTRICAL ENGINEER'S HINTS</h3>

                <p id="power-hint">
                    Select one expression from each side.
                    Match expressions with equal answers.
                </p>

                <button id="power-hint-button">
                    Show Hint
                </button>
            </div>

            <p id="power-message">
                Select your first connection!
            </p>

            <div id="power-finale"></div>

        </main>
    `;

    document.body.appendChild(screen);

    const style = document.createElement("style");
    style.id = "power-puzzle-style";

    style.textContent = `

        #village-background {
            position:fixed;
            inset:0;
            z-index:-1;
            overflow:hidden;
        }

        #village-background svg {
            position:absolute;
            inset:0;
        }

        #village-dark-overlay {
            position:absolute;
            inset:0;
            background:rgba(3,5,15,.25);
            pointer-events:none;
        }

        .village-window {
            fill:#11121b;
            stroke:#574536;
            stroke-width:3;
            transition:all 1s;
        }

        .village-bulb,
        .village-string-light,
        .village-street-bulb {
            fill:#17151c;
            transition:all 1s;
        }

        #village-svg.lights-1 .village-window,
        #village-svg.lights-1 .village-bulb {
            fill:#ffba50;
        }

        #village-svg.lights-2 .village-window,
        #village-svg.lights-2 .village-bulb {
            fill:#ffcf68;
            filter:drop-shadow(0 0 9px #ffb52f);
        }

        #village-svg.lights-3 .village-string-light {
            fill:#ff5fba;
            filter:drop-shadow(0 0 8px #ff5fba);
        }

        #village-svg.lights-4 .village-street-bulb {
            fill:#fff0a0;
            filter:drop-shadow(0 0 15px #ffdf75);
        }

        #village-svg.lights-5 .village-window,
        #village-svg.lights-5 .village-bulb,
        #village-svg.lights-5 .village-string-light,
        #village-svg.lights-5 .village-street-bulb {
            fill:#ffe9a0;
            filter:drop-shadow(0 0 13px #ffbf48);
        }

        #power-game-content {
            position:relative;
            max-width:850px;
            margin:75px auto 30px;
            padding:20px;
            border-radius:20px;
            background:rgba(9,12,27,.88);
            border:1px solid rgba(255,200,100,.5);
            box-shadow:0 0 35px rgba(0,0,0,.5);
        }

        #power-game-content h1 {
            color:#ffd477;
            font-size:clamp(22px,4vw,36px);
        }

        #power-back-home {
            position:fixed;
            top:18px;
            left:18px;
            z-index:10;
            padding:12px 18px;
            border-radius:10px;
            border:1px solid #e9bd6b;
            background:#28182c;
            color:white;
            cursor:pointer;
        }

        .power-progress {
            padding:15px;
            margin:20px auto;
            border-radius:12px;
            background:#241a30;
            color:#ffd477;
        }

        .power-columns {
            display:grid;
            grid-template-columns:1fr 1fr;
            gap:20px;
        }

        .power-option {
            width:100%;
            display:block;
            padding:16px 8px;
            margin:10px 0;
            border-radius:10px;
            border:1px solid #ad8c5c;
            background:#292039;
            color:white;
            font-size:18px;
            cursor:pointer;
        }

        .power-option.selected {
            background:#9a612d;
            border:2px solid #ffd477;
        }

        .power-option.correct {
            background:#176b48;
            border-color:#83ffb6;
        }

        .power-option:disabled {
            opacity:1;
        }

        .power-hints {
            margin-top:25px;
            padding:18px;
            background:#251b31;
            border-radius:14px;
        }

        #power-hint-button {
            padding:12px 22px;
            border:0;
            border-radius:9px;
            background:#f4bd55;
            font-weight:bold;
            cursor:pointer;
        }

        #power-message {
            color:#ffe09a;
            font-weight:bold;
            min-height:30px;
        }

        #power-finale {
            display:none;
            margin:25px 0;
            padding:25px;
            border:2px solid #ffdb7a;
            border-radius:18px;
            background:linear-gradient(135deg,#38234b,#183e42);
        }

        @media(max-width:550px) {
            #power-game-content {
                margin-top:75px;
                padding:12px;
            }

            .power-columns {
                gap:8px;
            }

            .power-option {
                font-size:14px;
                padding:13px 4px;
            }
        }
    `;

    document.head.appendChild(style);

    document.getElementById("power-back-home")
        .addEventListener("click", () => {
            screen.remove();
            style.remove();
            showHome();
        });

    document.getElementById("power-hint-button")
        .addEventListener("click", showPowerHint);

    renderPowerOptions();
}

function renderPowerOptions() {

    const left = document.getElementById("power-left-list");
    const right = document.getElementById("power-right-list");

    if (!left || !right) return;

    left.innerHTML = "";
    right.innerHTML = "";

    const rightOrder = [3, 0, 4, 2, 1];

    powerPairs.forEach((pair, index) => {

        const button = document.createElement("button");

        button.className = "power-option";
        button.textContent = `${index + 1}. ${pair.left}`;

        if (powerMatched.has(index)) {
            button.classList.add("correct");
            button.textContent += " ✓";
            button.disabled = true;
        }

        if (selectedPowerLeft === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            if (powerMatched.has(index)) return;

            selectedPowerLeft = index;
            checkPowerSelection();
        });

        left.appendChild(button);
    });

    rightOrder.forEach(index => {

        const pair = powerPairs[index];

        const button = document.createElement("button");

        button.className = "power-option";
        button.textContent = `${index + 1}. ${pair.right}`;

        if (powerMatched.has(index)) {
            button.classList.add("correct");
            button.textContent += " ✓";
            button.disabled = true;
        }

        if (selectedPowerRight === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            if (powerMatched.has(index)) return;

            selectedPowerRight = index;
            checkPowerSelection();
        });

        right.appendChild(button);
    });
}

function checkPowerSelection() {

    if (selectedPowerLeft === null ||
        selectedPowerRight === null) return;

    const leftIndex = selectedPowerLeft;
    const rightIndex = selectedPowerRight;

    if (leftIndex === rightIndex) {

        if (!powerMatched.has(leftIndex)) {

            powerMatched.add(leftIndex);
            powerConnections++;

            document.getElementById("power-message").textContent =
                "⚡ Excellent! Correct connection!";

            playSuccessSound();

            illuminateVillage();
        }

    } else {

        document.getElementById("power-message").textContent =
            "❌ Not the same answer. Try again!";

        playTone(180,0.2,"sawtooth",0.1);
    }

    selectedPowerLeft = null;
    selectedPowerRight = null;

    renderPowerOptions();

    document.getElementById("power-progress").textContent =
        `${powerConnections} / 5`;

    if (powerConnections === 5) {
        finishPowerPuzzle();
    }
}

function illuminateVillage() {

    const village = document.getElementById("village-svg");

    if (!village) return;

    village.classList.remove(
        "lights-1","lights-2","lights-3","lights-4","lights-5"
    );

    village.classList.add(`lights-${powerConnections}`);

    const labels = [
        "",
        "🏠 Some houses are lighting up!",
        "✨ More houses are glowing!",
        "🌈 Decorative lights are ON!",
        "💡 Streetlights are restored!",
        "🎆 BHIMAPURAM IS FULLY ILLUMINATED!"
    ];

    document.getElementById("power-lights").textContent =
        `${powerConnections} / 5`;

    document.getElementById("power-message").textContent =
        labels[powerConnections];

    playSuccessSound();
}

function showPowerHint() {

    const hint = document.getElementById("power-hint");

    hint.textContent = powerHints[
        Math.min(powerHintIndex, powerHints.length - 1)
    ];

    powerHintIndex++;
}

function finishPowerPuzzle() {

    powerPuzzleSolved = true;

    const finale = document.getElementById("power-finale");

    finale.style.display = "block";

    document.getElementById("power-status").textContent =
        "🎉 POWER RESTORED! 🎉";

    finale.innerHTML = `
        <div style="font-size:55px;">🏠 🪔 🎆 🌈</div>

        <h1 style="color:#ffe28a;">
            BHIMAPURAM IS SHINING AGAIN!
        </h1>

        <h2>YOU RESTORED THE MAGIC!</h2>

        <p>All five electrical connections completed.</p>

        <h3>🏠 All houses illuminated</h3>
        <h3>✨ Decorative lights switched on</h3>
        <h3>💡 Streetlights restored</h3>
        <h3>🛕 Temple glowing</h3>

        <h1 style="color:#8dffba;">25 / 25 POINTS</h1>

        <button id="power-finish-home" style="
            padding:15px 25px;
            border:0;
            border-radius:10px;
            background:#f4bd55;
            font-weight:bold;
            cursor:pointer;">
            Back to Home
        </button>
    `;

    playSuccessSound();

    document.getElementById("power-finish-home")
        .addEventListener("click", () => {

            document.getElementById("power-puzzle-screen")?.remove();
            document.getElementById("power-puzzle-style")?.remove();

            showHome();
        });
}

/* ================= END POWER CUT CHALLENGE ================= */
// =====================================
// BHIMAPURAM - DIWALI MUSIC CONTROLLER
// =====================================

(() => {
    const music = document.getElementById("background-music");
    let soundButton = document.getElementById("sound-toggle");

    if (!music || !soundButton) {
        console.error("Music element or sound button not found.");
        return;
    }

    // Remove old click listeners to prevent conflicts
    const newButton = soundButton.cloneNode(true);
    soundButton.replaceWith(newButton);
    soundButton = newButton;

    music.loop = true;
    music.volume = 0.35;
    music.muted = false;

    function updateButton() {
        soundButton.textContent = music.muted ? "🔇 Sound OFF" : "🔊 Sound ON";
        soundButton.setAttribute("aria-pressed", String(!music.muted));
    }

    // Start music after entering the village
    const enterButton = document.getElementById("enter-hometown-button");

    enterButton?.addEventListener("click", () => {
        music.play().catch(error => {
            console.log("Music playback could not start:", error);
        });
    });

    // Sound ON / OFF
    soundButton.addEventListener("click", async () => {
        if (music.muted) {
            music.muted = false;

            try {
                await music.play();
            } catch (error) {
                console.log("Could not play music:", error);
            }
        } else {
            music.muted = true;
        }

        updateButton();
    });

    updateButton();
})();