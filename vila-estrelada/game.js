import * as THREE from "three";

const SAVE_KEY = "starry-town-spotted-v1";
const MUTE_KEY = "starry-town-mute-v1";

const ANIMAL_DEFS = [
  {
    id: "quero-quero",
    name: "Quero-quero",
    en: "Southern lapwing",
    sci: "Vanellus chilensis",
    fact: "Vive nos campos do Sul e grita o próprio nome.",
    factEn: "It lives in the fields of the south and shouts its own name.",
    hint: "No capim baixo, à direita do caminho.",
    hintEn: "In the short grass, to the right of the path.",
    x: 5.2,
    z: 14.6,
    radius: 2.6,
  },
  {
    id: "tatu",
    name: "Tatu-galinha",
    en: "Nine-banded armadillo",
    sci: "Dasypus novemcinctus",
    fact: "Um cavador de casco em faixas, comum nas beiras de mata do Sul.",
    factEn: "A banded digger, common along the wooded edges of the south.",
    hint: "Fuçando o canteiro de flores.",
    hintEn: "Snuffling in the flower bed.",
    x: -12.2,
    z: 13.6,
    radius: 2.4,
  },
  {
    id: "quati",
    name: "Quati",
    en: "South American coati",
    sci: "Nasua nasua",
    fact: "O rabo listrado e o focinho comprido investigam as árvores do Sul.",
    factEn: "The ringed tail and long nose poke through the trees of the south.",
    hint: "Junto da palmeira.",
    hintEn: "By the palm tree.",
    x: -17.5,
    z: 11.3,
    radius: 2.5,
  },
  {
    id: "joao",
    name: "João-de-barro",
    en: "Rufous hornero",
    sci: "Furnarius rufus",
    fact: "Constrói uma casa de barro em forma de forno e canta em cima.",
    factEn: "It builds a clay oven for a house, then sings on top.",
    hint: "Perto de uma casinha de barro, num poste.",
    hintEn: "By a little clay house on a post.",
    x: -5.2,
    z: 9.5,
    radius: 2.5,
  },
  {
    id: "gralha",
    name: "Gralha-azul",
    en: "Azure jay",
    sci: "Cyanocorax caeruleus",
    fact: "O pássaro azul das araucárias e um símbolo do Paraná.",
    factEn: "The blue bird of the araucaria forests, and a symbol of Paraná.",
    hint: "Dentro da árvore roxa.",
    hintEn: "In the purple tree.",
    x: 7.6,
    z: 9.8,
    radius: 2.9,
  },
  {
    id: "coruja",
    name: "Coruja-buraqueira",
    en: "Burrowing owl",
    sci: "Athene cunicularia",
    fact: "Fica de pé nas cercas, de noite, com olhos amarelos bem abertos.",
    factEn: "It stands on fences at night with wide yellow eyes.",
    hint: "Em cima da cerca, olhos amarelos, no caminho da escola.",
    hintEn: "On the fence with yellow eyes, on the way to the school.",
    x: 12.2,
    z: 5.55,
    radius: 2.6,
  },
  {
    id: "graxaim",
    name: "Graxaim",
    en: "Crab-eating fox",
    sci: "Cerdocyon thous",
    fact: "Não é a raposa da Europa. Trota de noite na beira das cidades do Sul.",
    factEn: "Not a European fox. It trots the edges of southern towns after dark.",
    hint: "Andando pelo caminho da direita, de noite.",
    hintEn: "Walking the path on the right, at night.",
    x: 15.5,
    z: 15.5,
    radius: 2.7,
    patrol: [
      [15.5, 15.5],
      [19.6, 13.6],
      [21.6, 15.9],
      [17.2, 16.7],
    ],
  },
  {
    id: "capivara",
    name: "Capivara",
    en: "Capybara",
    sci: "Hydrochoerus hydrochaeris",
    fact: "O maior roedor do mundo, calmo na beira dos rios do Sul.",
    factEn: "The world's largest rodent, calm on the riverbanks of the south.",
    hint: "Na beira do rio, do lado de cá.",
    hintEn: "On this side of the riverbank.",
    x: -8.2,
    z: -3.55,
    radius: 3.1,
    yaw: -Math.PI / 2,
  },
  {
    id: "garca",
    name: "Garça-branca-grande",
    en: "Great egret",
    sci: "Ardea alba",
    fact: "Espera na água rasa, parada como tinta no quadro, e depois fisga um peixe.",
    factEn: "It waits in the shallows, still as paint, then spears a fish.",
    hint: "Na água rasa, vista da margem.",
    hintEn: "In the shallow water, seen from the bank.",
    x: 1.2,
    z: -7.4,
    radius: 4.3,
  },
  {
    id: "jacare",
    name: "Jacaré-de-papo-amarelo",
    en: "Broad-snouted caiman",
    sci: "Caiman latirostris",
    fact: "O jacaré dos rios do Sul. O papo amarelo deu o nome.",
    factEn: "The caiman of southern rivers. The yellow throat gives it the name.",
    hint: "Quase só os olhos, no rio. Chegue na ponte.",
    hintEn: "Mostly just the eyes, in the river. Use the bridge.",
    x: 11.3,
    z: -10.6,
    radius: 4.4,
  },
  {
    id: "tucano",
    name: "Tucano-de-bico-verde",
    en: "Green-billed toucan",
    sci: "Ramphastos dicolorus",
    fact: "O tucano da Mata Atlântica do Sul, de bico verde e peito vermelho.",
    factEn: "The toucan of the southern Atlantic forest, with a green bill and a red chest.",
    hint: "No alto da árvore, ao lado da escola.",
    hintEn: "High in the tree beside the school.",
    x: 25.0,
    z: 8.5,
    radius: 3.1,
  },
  {
    id: "bugio",
    name: "Bugio-ruivo",
    en: "Southern brown howler",
    sci: "Alouatta guariba",
    fact: "No fim da tarde o rugido dele atravessa a mata. É o bugio do Sul.",
    factEn: "At dusk its roar rolls through the forest. This is the howler of the south.",
    hint: "Na mata do outro lado da ponte.",
    hintEn: "In the trees on the far side of the bridge.",
    x: 16.8,
    z: -26.3,
    radius: 3.2,
  },
];

const OUTFITS = [
  { id: "lia", name: "Lia", kind: "shirt", cloth: 0xf2c14e, cloth2: 0x2f6fbe, skin: 0xe0a36a, hairStyle: "short" },
  { id: "nina", name: "Nina", kind: "dress", cloth: 0x6eb7e0, skin: 0xc68642, hairStyle: "bob" },
  { id: "bel", name: "Bel", kind: "dress", cloth: 0xe25a1c, skin: 0x8d5524, hairStyle: "puffs", dots: true, dotColor: 0xf2c14e },
];

const HOUSES = [
  { id: "left", x: -15.2, z: 6.2, w: 5.2, d: 4.0, h: 2.5, wall: 0xf4f1e8, roof: 0xe25a1c, door: 0xd7eee4, light: true },
  { id: "white", x: -9.6, z: 3.4, w: 4.2, d: 3.5, h: 2.35, wall: 0xf7f4ee, roof: 0xd4531c, door: 0x6b4a32 },
  { id: "pink", x: -3.4, z: 1.6, w: 3.8, d: 3.3, h: 2.2, wall: 0xf3b7c8, roof: 0xe25a1c, door: 0x5c3a48 },
  { id: "blue", x: 1.4, z: 5.4, w: 4.6, d: 3.8, h: 2.45, wall: 0x9fd4ea, roof: 0xe06a28, door: 0x2c6cb0, light: true },
  { id: "school", x: 20.2, z: 4.2, w: 5.6, d: 4.2, h: 2.7, wall: 0xf4f1e8, roof: 0xe25a1c, door: 0x243044, school: true, light: true },
  { id: "far-a", x: -18.2, z: -21.1, w: 3.1, d: 2.6, h: 1.7, wall: 0xf7f4ee, roof: 0xd4531c, door: 0x6b4a32 },
  { id: "far-b", x: -12.4, z: -20.7, w: 2.8, d: 2.5, h: 1.6, wall: 0xf3b7c8, roof: 0xe25a1c, door: 0x5c3a48 },
  { id: "far-c", x: 1.6, z: -21.3, w: 3.0, d: 2.5, h: 1.65, wall: 0x9fd4ea, roof: 0xe06a28, door: 0x2c6cb0 },
  { id: "far-d", x: 12.2, z: -21.0, w: 3.2, d: 2.6, h: 1.75, wall: 0xf4f1e8, roof: 0xe25a1c, door: 0x6b4a32 },
  { id: "chapel", x: -9.0, z: -25.4, w: 3.3, d: 4.3, h: 2.5, wall: 0xf7f4ee, roof: 0xd4531c, door: 0x6b4a32, chapel: true, light: true },
];

const RIVER = { minX: -40, maxX: 40, minZ: -18.6, maxZ: -4.7 };
const BRIDGE = { minX: 5.05, maxX: 8.55, minZ: -20.0, maxZ: -3.3 };
const BOUNDS = { minX: -22.5, maxX: 26.6, minZ: -28.4, maxZ: 17.3 };

const view = document.querySelector("#view");
const intro = document.querySelector("#intro");
const card = document.querySelector("#card");
const journal = document.querySelector("#journal");
const countEl = document.querySelector("#count");
const whoEl = document.querySelector("#who");
const nearEl = document.querySelector("#near");
const hintEl = document.querySelector("#hint");
const errorEl = document.querySelector("#error");
const minimap = document.querySelector("#minimap");
const mapCtx = minimap.getContext("2d");

const keys = new Set();
const boxes = [];
const circles = [];
const mapHouses = [];
const people = [];
const animals = [];

const state = {
  started: false,
  outfit: 0,
  runLock: false,
  found: loadFound(),
  muted: localStorage.getItem(MUTE_KEY) === "1",
  audio: null,
  camYaw: 0.18,
  camPitch: 0.34,
  camDist: 7.4,
  camReady: false,
  cardUntil: 0,
  cardSticky: false,
  time: 0,
  lookPointer: null,
  townCheer: 0,
};

// Medición agregada (Umami, sin cookies): no hace nada si la analítica no está activa.
// Va antes de crear el renderer para poder registrar también el fallo de WebGL.
// Nunca se envía nombre, texto ni identificador de la persona que juega.
function track(name, data) {
  try {
    // gpisTrack (assets/js/analytics.js) guarda el evento hasta que cargue Umami.
    if (typeof window.gpisTrack === "function") window.gpisTrack(name, data);
  } catch (e) { /* la medición nunca debe romper el juego */ }
}

// La marca es compartida con el script de index.html, que registra los errores aunque
// el módulo no llegue a ejecutarse: así cada visita cuenta como máximo un jogo-erro.
function trackError(message) {
  if (window.__gpisJogoErro) return;
  window.__gpisJogoErro = true;
  track("jogo-erro", { motivo: String(message || "").slice(0, 80) });
}

window.addEventListener("error", (event) => {
  trackError(event.message);
  if (!window.__gpisJogoAberto && typeof window.__gpisAviso === "function") {
    window.__gpisAviso();
    return;
  }
  errorEl.hidden = false;
  errorEl.textContent = event.message || "Não foi possível abrir o povoado.";
});

const matCache = new Map();
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.setClearColor(0x1a4e86);
view.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x1a4d86, 48, 125);
const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 420);

const clock = new THREE.Clock();
const softTex = makeSoftTexture();
const skyRig = new THREE.Group();
scene.add(skyRig);

let player;
let waterTex;

document.querySelector("#start").addEventListener("click", startGame);
document.querySelector("#btn-journal").addEventListener("click", () => toggleJournal());
document.querySelector("#close-journal").addEventListener("click", () => toggleJournal(false));
document.querySelector("#btn-clothes").addEventListener("click", () => cycleOutfit());
document.querySelector("#btn-sound").addEventListener("click", () => toggleMute());
document.querySelector("#card-dismiss").addEventListener("click", () => hideCard());
document.querySelector("#reset-journal").addEventListener("click", resetJournal);

document.querySelectorAll("#pad button[data-k]").forEach((button) => {
  const key = button.dataset.k;
  const down = (event) => {
    event.preventDefault();
    keys.add(key);
  };
  const up = (event) => {
    event.preventDefault();
    keys.delete(key);
  };
  button.addEventListener("pointerdown", down);
  button.addEventListener("pointerup", up);
  button.addEventListener("pointerleave", up);
  button.addEventListener("pointercancel", up);
});
document.querySelector("#btn-run").addEventListener("click", () => {
  state.runLock = !state.runLock;
  document.querySelector("#btn-run").classList.toggle("on", state.runLock);
});

window.addEventListener("keydown", (event) => {
  keys.add(event.key.toLowerCase());
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(event.key.toLowerCase())) event.preventDefault();
  if (event.key === "j" || event.key === "J") toggleJournal();
  if (event.key === "c" || event.key === "C") cycleOutfit();
  if (event.key === "m" || event.key === "M") toggleMute();
  if (event.key === "Escape") toggleJournal(false);
  if (event.key === "1") setOutfit(0);
  if (event.key === "2") setOutfit(1);
  if (event.key === "3") setOutfit(2);
});
window.addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));
window.addEventListener("resize", resize);
window.addEventListener("blur", () => keys.clear());

renderer.domElement.addEventListener("contextmenu", (event) => event.preventDefault());
renderer.domElement.addEventListener("pointerdown", (event) => {
  if (!state.started) return;
  if (event.pointerType === "touch" && event.clientX < window.innerWidth * 0.34) return;
  state.lookPointer = event.pointerId;
  renderer.domElement.setPointerCapture(event.pointerId);
});
renderer.domElement.addEventListener("pointermove", (event) => {
  if (event.pointerId !== state.lookPointer) return;
  if (event.pointerType === "mouse" && (event.buttons & 1) === 0) return;
  state.camYaw -= event.movementX * 0.005;
  state.camPitch -= event.movementY * 0.0035;
  state.camPitch = clamp(state.camPitch, 0.28, 1.12);
});
renderer.domElement.addEventListener("pointerup", (event) => {
  if (event.pointerId === state.lookPointer) state.lookPointer = null;
});
renderer.domElement.addEventListener("wheel", (event) => {
  event.preventDefault();
  state.camDist = clamp(state.camDist + event.deltaY * 0.008, 4.4, 11);
}, { passive: false });

function startGame() {
  if (!state.started) track("jogo-iniciou");
  state.started = true;
  intro.hidden = true;
  ensureAudio();
  renderer.domElement.focus?.();
}

function initWorld() {
  const hemi = new THREE.HemisphereLight(0xc5d4f5, 0x4e7a32, 0.92);
  scene.add(hemi);
  const moon = new THREE.DirectionalLight(0xfff4d2, 1.18);
  moon.position.set(48, 74, 22);
  scene.add(moon);
  const fill = new THREE.DirectionalLight(0x6f8ec8, 0.38);
  fill.position.set(-28, 18, -12);
  scene.add(fill);
  scene.add(new THREE.AmbientLight(0x6e84b8, 0.28));

  buildSky();
  buildGround();
  buildWater();
  buildPaths();
  for (const house of HOUSES) addHouse(house);
  addPalm(-19.2, 10.5);
  addJacaranda(7.6, 9.8);
  addPerchTree(25.0, 8.5, 0x2f8a45, 2.55);
  addPerchTree(16.8, -26.3, 0x246b38, 1.55, 0x6b4a2a);
  addRoundTree(-22.4, 4.2, 1.15, 0x2c7a3e);
  addRoundTree(-21.6, 12.4, 1.05, 0x347f46, true);
  addRoundTree(-22.0, -1.2, 1.2, 0x24683a);
  addRoundTree(24.2, -2.4, 1.1, 0x2f7a40, true);
  addAraucaria(-18.4, -26.6, 1);
  addAraucaria(5.2, -27.4, 0.85);
  addHills();
  addFlowers();
  addReeds();
  addRocks();
  addFence();
  addBridge();
  addBoat();
  addEasel();
  addWheelbarrow(10.6, 13.1);
  addVillagers();
  for (const def of ANIMAL_DEFS) animals.push(spawnAnimal(def));
  checkPlacement();
}

function buildSky() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const g = canvas.getContext("2d");
  const grd = g.createLinearGradient(0, 0, 0, 512);
  grd.addColorStop(0, "#071433");
  grd.addColorStop(0.42, "#10285c");
  grd.addColorStop(0.74, "#1a4e86");
  grd.addColorStop(1, "#2a6496");
  g.fillStyle = grd;
  g.fillRect(0, 0, 1024, 512);
  g.save();
  g.translate(620, 150);
  g.rotate(-0.5);
  const band = g.createLinearGradient(0, -36, 0, 36);
  band.addColorStop(0, "rgba(190, 210, 255, 0)");
  band.addColorStop(0.5, "rgba(210, 220, 255, 0.16)");
  band.addColorStop(1, "rgba(190, 210, 255, 0)");
  g.fillStyle = band;
  g.fillRect(-520, -36, 1040, 72);
  g.restore();
  const starRnd = mulberry32(11);
  for (let i = 0; i < 640; i += 1) {
    const x = starRnd() * 1024;
    const y = starRnd() * 300;
    const r = starRnd() < 0.08 ? 1.7 : starRnd() * 1.05 + 0.25;
    g.fillStyle = starRnd() < 0.14 ? "rgba(255, 232, 196, 0.95)" : "rgba(255, 255, 255, 0.92)";
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(200, 28, 18),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }),
  );
  skyRig.add(sky);

  const moonMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(7.5, 20, 16), moonMat);
  moon.position.set(78, 92, 34);
  skyRig.add(moon);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: softTex,
    color: 0xfff1c2,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  }));
  glow.position.copy(moon.position);
  glow.scale.set(46, 46, 1);
  skyRig.add(glow);
}

function buildGround() {
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), lambert(0x3f8f34));
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);
  addPatch(0, 6, 28, 18, 0x57a63c, 0.02);
  addPatch(-8, 12, 10, 7, 0xc6d35a, 0.025);
  addPatch(8, 14, 9, 6, 0x7fbf45, 0.026);
  addPatch(18, 6, 8, 6, 0x4e9a38, 0.024);
  addPatch(-4, -24, 16, 8, 0x2f7a34, 0.022);
  addPatch(14, -25, 12, 7, 0x347f3c, 0.023);
}

function addPatch(x, z, rx, rz, color, y) {
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(1, 22), lambert(color));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.scale.set(rx, rz, 1);
  scene.add(mesh);
}

function buildWater() {
  waterTex = makeWaterTexture();
  const water = new THREE.Mesh(new THREE.PlaneGeometry(80, 13.9), new THREE.MeshLambertMaterial({ map: waterTex }));
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.04, (RIVER.minZ + RIVER.maxZ) / 2);
  scene.add(water);
  const sandGeo = new THREE.PlaneGeometry(78, 1.15);
  const sandMat = lambert(0xd2b07a);
  for (const z of [-4.15, -19.15]) {
    const sand = new THREE.Mesh(sandGeo, sandMat);
    sand.rotation.x = -Math.PI / 2;
    sand.position.set(0, 0.03, z);
    scene.add(sand);
  }
  const reflection = new THREE.Mesh(
    new THREE.CircleGeometry(2.4, 24),
    new THREE.MeshBasicMaterial({
      color: 0xfff1c4,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  reflection.rotation.x = -Math.PI / 2;
  reflection.scale.set(1, 2.5, 1);
  reflection.position.set(16, 0.055, -12);
  reflection.name = "moon-reflection";
  scene.add(reflection);
}

function buildPaths() {
  const ribbons = [
    [[0, 16.6], [0, 11.2], [1.2, 8.6]],
    [[1.2, 8.6], [8, 7.6], [14, 7.0], [20.2, 6.6]],
    [[0, 12.2], [-6, 10.2], [-12, 8.4], [-14.4, 7.6]],
    [[1.2, 8.6], [4.2, 2.2], [6.8, -3.1]],
    [[-1, -3.15], [-10.5, -3.35]],
    [[6.8, -19.4], [6.8, -23.6], [16.2, -25.4]],
    [[6.8, -23.6], [-2, -23.4], [-9, -23.15]],
  ];
  for (const points of ribbons) addRibbon(points, 2.55, 0xa86428, 0.028);
  for (const points of ribbons) addRibbon(points, 1.85, 0xc47a32, 0.036);
}

function addRibbon(points, width, color, y) {
  const positions = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz) || 1;
    const px = (-dz / len) * width * 0.5;
    const pz = (dx / len) * width * 0.5;
    positions.push(
      a[0] + px, y, a[1] + pz,
      a[0] - px, y, a[1] - pz,
      b[0] - px, y, b[1] - pz,
      a[0] + px, y, a[1] + pz,
      b[0] - px, y, b[1] - pz,
      b[0] + px, y, b[1] + pz,
    );
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  scene.add(new THREE.Mesh(geo, lambert(color)));
}

function addHouse(spec) {
  const group = new THREE.Group();
  group.position.set(spec.x, 0, spec.z);
  const body = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h, spec.d), lambert(spec.wall));
  body.position.y = spec.h / 2;
  group.add(body);
  const roofH = spec.h * 0.58;
  const roofGeo = new THREE.ConeGeometry(1, roofH, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.translate(0, roofH / 2, 0);
  roofGeo.scale((spec.w * 1.16) / Math.SQRT2, 1, (spec.d * 1.16) / Math.SQRT2);
  roofGeo.computeVertexNormals();
  const roof = new THREE.Mesh(roofGeo, lambert(spec.roof, true));
  roof.position.y = spec.h;
  group.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.2, spec.h * 0.46, 0.08), lambert(spec.door));
  door.position.set(0, spec.h * 0.23, spec.d / 2 + 0.03);
  group.add(door);
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffc56b });
  const winXs = spec.school ? [-spec.w * 0.24, spec.w * 0.24] : [-spec.w * 0.27, spec.w * 0.27];
  for (const wx of winXs) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.15, spec.h * 0.16, 0.06), winMat);
    win.position.set(wx, spec.h * 0.62, spec.d / 2 + 0.04);
    group.add(win);
  }
  if (spec.school) {
    const sign = makeSign("ESCOLA");
    sign.position.set(0, spec.h * 0.86, spec.d / 2 + 0.08);
    group.add(sign);
  }
  if (spec.chapel) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.5, 0.7), lambert(spec.wall));
    tower.position.set(0, spec.h + 0.75, 0);
    group.add(tower);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.7, 0.1), lambert(0xf7f4ee));
    crossV.position.set(0, spec.h + 1.75, 0);
    group.add(crossV);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.1), lambert(0xf7f4ee));
    crossH.position.set(0, spec.h + 1.9, 0);
    group.add(crossH);
  }
  if (spec.light) {
    const light = new THREE.PointLight(0xffb15a, 0.38, 7.5, 2);
    light.position.set(0, spec.h * 0.7, spec.d / 2 + 0.6);
    group.add(light);
  }
  scene.add(group);
  const margin = 0.18;
  const box = {
    minX: spec.x - spec.w / 2 - margin,
    maxX: spec.x + spec.w / 2 + margin,
    minZ: spec.z - spec.d / 2 - margin,
    maxZ: spec.z + spec.d / 2 + margin,
    h: spec.h + roofH + (spec.chapel ? 1.8 : 0.2),
  };
  boxes.push(box);
  mapHouses.push(box);
}

function makeSign(text) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 160;
  const g = canvas.getContext("2d");
  g.fillStyle = "#f4f1e8";
  g.fillRect(0, 0, 512, 160);
  g.strokeStyle = "#1c2430";
  g.lineWidth = 14;
  g.strokeRect(10, 10, 492, 140);
  g.fillStyle = "#1c2430";
  g.font = "700 86px Georgia, serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 256, 84);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.72), new THREE.MeshBasicMaterial({ map: tex }));
  return mesh;
}

function addPalm(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  let y = 0;
  for (let i = 0; i < 4; i += 1) {
    const h = 1.25;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.16 - i * 0.02, 0.22 - i * 0.02, h, 6), lambert(0x8a623c));
    seg.position.set(Math.sin(i) * 0.08, y + h / 2, i * 0.05);
    seg.rotation.z = 0.08;
    group.add(seg);
    y += h * 0.9;
  }
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const frond = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 2.3), lambert(i % 2 ? 0x1f8a3c : 0x2f9a48));
    frond.position.set(Math.sin(angle) * 0.95, y - 0.15, Math.cos(angle) * 0.95);
    frond.rotation.y = -angle;
    frond.rotation.x = 0.55;
    group.add(frond);
  }
  scene.add(group);
  circles.push({ x, z, r: 0.42 });
}

function addJacaranda(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 2.3, 6), lambert(0x6b4a2e));
  trunk.position.y = 1.15;
  group.add(trunk);
  const colors = [0x7a3ec0, 0xb06ae0, 0x8a4ec8, 0x9a5cd4];
  const puffs = [[0, 3.15, 0, 1.15], [0.7, 2.7, 0.3, 0.85], [-0.65, 2.75, 0.2, 0.8], [0.2, 3.4, -0.55, 0.75], [0.15, 2.55, 0.85, 0.7]];
  puffs.forEach((puff, index) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(puff[3], 10, 8), lambert(colors[index % colors.length]));
    mesh.position.set(puff[0], puff[1], puff[2]);
    group.add(mesh);
  });
  scene.add(group);
  circles.push({ x, z, r: 0.4 });
}

function addPerchTree(x, z, leaf, perchY, trunkColor = 0x6b4428) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, perchY + 1.2, 6), lambert(trunkColor));
  trunk.position.y = (perchY + 1.2) / 2;
  group.add(trunk);
  const branch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 1.1), lambert(trunkColor));
  branch.position.set(0, perchY, 0.45);
  group.add(branch);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.25, 10, 8), lambert(leaf));
  canopy.position.set(-0.2, perchY + 1.35, -0.25);
  group.add(canopy);
  const canopy2 = new THREE.Mesh(new THREE.SphereGeometry(0.85, 10, 8), lambert(leaf));
  canopy2.position.set(0.45, perchY + 1.05, -0.55);
  group.add(canopy2);
  scene.add(group);
  circles.push({ x, z, r: 0.42 });
}

function addRoundTree(x, z, scale, color, blossoms = false) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.scale.setScalar(scale);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 1.5, 6), lambert(0x6b4428));
  trunk.position.y = 0.75;
  group.add(trunk);
  const crown = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 8), lambert(color));
  crown.position.y = 1.85;
  group.add(crown);
  if (blossoms) {
    for (const spot of [[0.4, 2.2, 0.4], [-0.45, 2.0, 0.2], [0.1, 2.4, -0.3]]) {
      const flower = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), lambert(0xb06ae0));
      flower.position.set(spot[0], spot[1], spot[2]);
      group.add(flower);
    }
  }
  scene.add(group);
  circles.push({ x, z, r: 0.38 * scale });
}

function addAraucaria(x, z, scale) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.scale.setScalar(scale);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 3.4, 6), lambert(0x5c4632));
  trunk.position.y = 1.7;
  group.add(trunk);
  for (let tier = 0; tier < 3; tier += 1) {
    const y = 2.1 + tier * 0.7;
    for (let i = 0; i < 5; i += 1) {
      const angle = (i / 5) * Math.PI * 2 + tier * 0.3;
      const branch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.9), lambert(0x1e6b34));
      branch.position.set(Math.sin(angle) * 0.42, y, Math.cos(angle) * 0.42);
      branch.rotation.y = -angle;
      branch.rotation.x = -0.7;
      group.add(branch);
    }
  }
  scene.add(group);
  circles.push({ x, z, r: 0.36 });
}

function addHills() {
  const hills = [
    [-30, -8, 10, 5, 0x1d4a86],
    [-16, -42, 14, 8, 0x163a78],
    [0, -46, 16, 9, 0x1e4f90],
    [18, -44, 13, 7.5, 0x2458a0],
    [34, -36, 12, 6, 0x1a4684],
    [-36, -28, 11, 5.5, 0x2a5cb0],
    [40, -24, 10, 4.5, 0x163e80],
  ];
  for (const [x, z, r, h, color] of hills) {
    const mesh = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), lambert(color, true));
    mesh.position.set(x, h / 2 - 1.4, z);
    scene.add(mesh);
  }
}

function addFlowers() {
  const rnd = mulberry32(27);
  const spots = { white: [], red: [], blue: [], yellow: [] };
  const beds = [
    { x: -12.4, z: 13.8, w: 7.2, d: 3.2, n: 90 },
    { x: 5.4, z: 8.4, w: 2.4, d: 1.6, n: 24 },
    { x: 12.4, z: 8.7, w: 2.2, d: 1.5, n: 28 },
  ];
  const keys = ["white", "red", "blue", "yellow"];
  for (const bed of beds) {
    for (let i = 0; i < bed.n; i += 1) {
      const key = keys[Math.floor(rnd() * keys.length)];
      spots[key].push([
        bed.x + (rnd() - 0.5) * bed.w,
        0.06,
        bed.z + (rnd() - 0.5) * bed.d,
        rnd() * 6,
        0.7 + rnd() * 0.8,
      ]);
    }
  }
  const colors = { white: 0xf7f7f2, red: 0xe23b3b, blue: 0x4a63d8, yellow: 0xf2c14a };
  const geo = new THREE.SphereGeometry(0.075, 6, 5);
  for (const key of keys) scatter(geo, colors[key], spots[key]);
  const bush = [[12.2, 0.28, 8.6, 0.55], [12.7, 0.42, 8.2, 0.4], [11.7, 0.36, 8.3, 0.36]];
  for (const [x, y, z, s] of bush) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(s, 8, 6), lambert(y > 0.35 ? 0xd23b3b : 0x2f7a3a));
    mesh.position.set(x, y, z);
    scene.add(mesh);
  }
}

function addReeds() {
  const geo = new THREE.ConeGeometry(0.05, 0.7, 4);
  const spots = [];
  const rnd = mulberry32(8);
  for (let i = 0; i < 42; i += 1) {
    const side = i % 2 === 0 ? -4.55 : -18.85;
    spots.push([-20 + rnd() * 40, 0.35, side + (rnd() - 0.5) * 0.3, 0, 0.7 + rnd() * 0.6]);
  }
  scatter(geo, 0x2f8a3c, spots);
}

function addRocks() {
  const rocks = [[17.4, 0.22, -2.8, 0.55], [18.6, 0.16, -3.4, 0.38], [16.2, 0.14, -2.2, 0.32], [-20.4, 0.2, -3.6, 0.48]];
  for (const [x, y, z, s] of rocks) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(s, 8, 6), lambert(0x8a8e96));
    mesh.position.set(x, y, z);
    mesh.scale.y = 0.7;
    scene.add(mesh);
    circles.push({ x, z, r: s * 0.7 });
  }
}

function addFence() {
  const posts = [[11.2, 5.35], [12.2, 5.55], [13.2, 5.75]];
  for (const [x, z] of posts) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 0.12), lambert(0x6b4a2e));
    post.position.set(x, 0.52, z);
    scene.add(post);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.08, 0.08), lambert(0x8a5a32));
  rail.position.set(12.2, 0.78, 5.55);
  rail.rotation.y = Math.atan2(0.4, 2);
  scene.add(rail);
}

function addBridge() {
  const x0 = BRIDGE.minX + 0.15;
  const x1 = BRIDGE.maxX - 0.15;
  const z0 = -3.6;
  const z1 = -19.6;
  const planks = 16;
  for (let i = 0; i < planks; i += 1) {
    const z = z0 + ((z1 - z0) * (i + 0.5)) / planks;
    const plank = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.08, 0.72), lambert(i % 2 ? 0x8a5a32 : 0x6e4528));
    plank.position.set((x0 + x1) / 2, 0.08, z);
    scene.add(plank);
  }
  for (const x of [BRIDGE.minX + 0.05, BRIDGE.maxX - 0.05]) {
    for (const z of [-4.2, -11.5, -18.8]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.12), lambert(0x5c3a22));
      post.position.set(x, 0.4, z);
      scene.add(post);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 15.2), lambert(0xc47a32));
    rail.position.set(x, 0.62, -11.6);
    scene.add(rail);
  }
  for (const z of [-4.0, -19.2]) {
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffc56b }));
    lantern.position.set(6.8, 0.95, z);
    scene.add(lantern);
  }
  const lamp = new THREE.PointLight(0xffb15a, 0.28, 6, 2);
  lamp.position.set(6.8, 1.1, -11.5);
  scene.add(lamp);
}

function addBoat() {
  const group = new THREE.Group();
  group.position.set(24, 0.12, -12);
  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 0.55), lambert(0xc4282a));
  group.add(hull);
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.5, 4), lambert(0xa01e22));
  bow.rotation.z = Math.PI / 2;
  bow.position.x = 0.95;
  group.add(bow);
  scene.add(group);
}

function addEasel() {
  const group = new THREE.Group();
  group.position.set(-6.3, 0, 15.35);
  group.rotation.y = Math.PI / 2;
  const legMat = lambert(0x6b3e22);
  for (const x of [-0.7, 0.7]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.7, 0.08), legMat);
    leg.position.set(x, 0.85, 0);
    leg.rotation.z = x > 0 ? -0.08 : 0.08;
    group.add(leg);
  }
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.05, 0.08), legMat);
  frame.position.y = 1.72;
  group.add(frame);
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(2.38, 1.85),
    new THREE.MeshBasicMaterial({ color: 0xf3ecd7 }),
  );
  board.position.set(0, 1.72, 0.05);
  group.add(board);
  scene.add(group);
  const loader = new THREE.TextureLoader();
  loader.load("./painting.jpg", (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    board.material.map = tex;
    board.material.needsUpdate = true;
  });
  boxes.push({ minX: -7.05, maxX: -5.55, minZ: 14.05, maxZ: 16.65, h: 2.8 });
}

function addWheelbarrow(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.18, 0.48), lambert(0x8a5a32));
  tray.position.set(0, 0.32, 0);
  group.add(tray);
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 10), lambert(0x2a2420));
  wheel.rotation.z = Math.PI / 2;
  wheel.position.set(0.42, 0.16, 0);
  group.add(wheel);
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.4), lambert(0x5c3a22));
  leg.position.set(-0.28, 0.14, 0);
  group.add(leg);
  scene.add(group);
  boxes.push({ minX: x - 0.45, maxX: x + 0.5, minZ: z - 0.35, maxZ: z + 0.35, h: 0.6 });
}

function addVillagers() {
  const adult = makePerson({
    kind: "shirt",
    cloth: 0xf0c14a,
    cloth2: 0x3a342c,
    skin: 0xc68642,
    hairStyle: "short",
    hat: 0xc4282a,
    scale: 1.22,
    seated: true,
  });
  placePerson(adult, -14.7, 8.85, 0.4);
  const kidA = makePerson({ kind: "shirt", cloth: 0xd23b3b, cloth2: 0x2a3a55, skin: 0x8d5524, hairStyle: "short", scale: 0.72, seated: true });
  placePerson(kidA, -13.35, 8.75, 0.2);
  const kidB = makePerson({ kind: "shirt", cloth: 0xf2c14e, cloth2: 0x2f6fbe, skin: 0xe0a36a, hairStyle: "puffs", scale: 0.62, seated: true });
  placePerson(kidB, -15.7, 9.15, -0.2);
  const walkerA = makePerson({ kind: "dress", cloth: 0xb07adf, skin: 0xe0a36a, hairStyle: "bob" });
  placePerson(walkerA, -1.2, 13.4, Math.PI);
  walkerA.route = [[-1.2, 11.4], [-1.2, 15.2]];
  const walkerB = makePerson({ kind: "shirt", cloth: 0xf7f4ee, cloth2: 0x2f6fbe, skin: 0xc68642, hairStyle: "short", scale: 0.92 });
  placePerson(walkerB, 16.8, 8.15, 0.6);
  walkerB.route = [[16.2, 8.0], [18.6, 7.5]];
  const stool = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 0.38), lambert(0x6b4a2e));
  stool.position.set(-14.7, 0.11, 8.85);
  scene.add(stool);
}

function placePerson(person, x, z, yaw) {
  person.root.position.set(x, person.seatedLift || 0, z);
  person.root.rotation.y = yaw;
  scene.add(person.root);
  people.push(person);
}

function spawnPlayer(index) {
  const outfit = OUTFITS[index];
  const person = makePerson({ ...outfit, scale: 1 });
  person.root.position.set(0, 0, 12.6);
  person.root.rotation.y = Math.PI;
  scene.add(person.root);
  person.outfit = index;
  return person;
}

function makePerson(spec) {
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);
  const skin = new THREE.MeshLambertMaterial({ color: spec.skin });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x1b1b1b });
  const cloth = spec.dots ? polkaMaterial(spec.cloth, spec.dotColor || 0xf2c14e) : new THREE.MeshLambertMaterial({ color: spec.cloth });
  const cloth2 = new THREE.MeshLambertMaterial({ color: spec.cloth2 || spec.cloth });
  const shoeMat = new THREE.MeshLambertMaterial({ color: 0x2a2420 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 0.2), spec.kind === "dress" ? cloth : cloth);
  body.position.y = 0.64;
  visual.add(body);
  const shorts = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.2), cloth2);
  shorts.position.y = 0.46;
  shorts.visible = spec.kind !== "dress";
  visual.add(shorts);
  const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.42, 8, 1, true), cloth);
  skirt.material.side = THREE.DoubleSide;
  skirt.position.y = 0.4;
  skirt.visible = spec.kind === "dress";
  visual.add(skirt);

  const head = new THREE.Group();
  head.position.y = 0.96;
  visual.add(head);
  head.add(new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), skin));
  addHair(head, spec.hairStyle || "short", hairMat);
  const eyeGeo = new THREE.SphereGeometry(0.018, 8, 6);
  const eyeMat = new THREE.MeshLambertMaterial({ color: 0x1a1a1a });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(0.055 * side, 0.02, 0.145);
    head.add(eye);
  }
  const smile = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.01), eyeMat);
  smile.position.set(0, -0.045, 0.15);
  head.add(smile);
  if (spec.hat) {
    const hatMat = new THREE.MeshLambertMaterial({ color: spec.hat });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.035, 12), hatMat);
    brim.position.y = 0.13;
    head.add(brim);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), hatMat);
    crown.scale.y = 0.65;
    crown.position.y = 0.2;
    head.add(crown);
  }

  const legMat = spec.kind === "dress" ? skin : cloth2;
  const legL = addLimb(visual, -0.08, 0.44, legMat, 0.1, 0.42, 0.1, shoeMat);
  const legR = addLimb(visual, 0.08, 0.44, legMat, 0.1, 0.42, 0.1, shoeMat);
  const armL = addLimb(visual, -0.24, 0.78, cloth, 0.09, 0.3, 0.09, skin);
  const armR = addLimb(visual, 0.24, 0.78, cloth, 0.09, 0.3, 0.09, skin);
  let seatedLift = 0;
  if (spec.seated) {
    legL.rotation.x = -1.2;
    legR.rotation.x = -1.2;
    seatedLift = 0.28;
  }
  root.scale.setScalar(spec.scale || 1);
  const blob = addBlob(root, 0.85);
  if (spec.seated) blob.position.y = (0.05 - seatedLift) / (spec.scale || 1);
  return { root, visual, legL, legR, armL, armR, seated: !!spec.seated, seatedLift, routeT: 0, routeDir: 1 };
}

function addHair(head, style, material) {
  if (style === "short") {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.165, 10, 8), material);
    cap.scale.set(1.02, 0.72, 1.05);
    cap.position.y = 0.06;
    head.add(cap);
  } else if (style === "bob") {
    const bob = new THREE.Mesh(new THREE.SphereGeometry(0.175, 10, 8), material);
    bob.scale.set(1.08, 0.95, 1.12);
    bob.position.y = 0.01;
    head.add(bob);
  } else {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), material);
    cap.scale.set(1.02, 0.7, 1.04);
    cap.position.y = 0.07;
    head.add(cap);
    for (const side of [-1, 1]) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), material);
      puff.position.set(0.14 * side, -0.02, 0.02);
      head.add(puff);
    }
  }
}

function addLimb(parent, x, y, material, w, h, d, tipMaterial) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.y = -h / 2;
  pivot.add(mesh);
  const tip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.07, d * 1.05), tipMaterial);
  tip.position.y = -h - 0.01;
  pivot.add(tip);
  parent.add(pivot);
  return pivot;
}

function spawnAnimal(def) {
  const root = new THREE.Group();
  root.position.set(def.x, 0, def.z);
  if (def.yaw) root.rotation.y = def.yaw;
  const visual = new THREE.Group();
  root.add(visual);
  const built = BUILDERS[def.id](visual);
  const wisp = makeWisp();
  wisp.position.y = built.wispY || 1.15;
  root.add(wisp);
  if (!built.noBlob) addBlob(root, built.blob || 0.9);
  scene.add(root);
  const animal = {
    ...def,
    root,
    visual,
    wisp,
    built,
    spotted: state.found.has(def.id),
    seg: 1,
    moving: false,
  };
  if (animal.spotted) wisp.visible = false;
  return animal;
}

const BUILDERS = {
  "quero-quero": (visual) => {
    const body = sph(visual, 0.22, 0xf4f1e8, 0, 0.48, 0, 1.1, 0.85, 1.3);
    box(visual, 0.28, 0.08, 0.34, 0x9aa3a8, -0.02, 0.5, 0);
    const head = new THREE.Group();
    head.position.set(0, 0.62, 0.16);
    visual.add(head);
    sph(head, 0.1, 0x222222, 0, 0, 0);
    box(head, 0.02, 0.14, 0.05, 0x222222, 0, 0.12, -0.02);
    box(head, 0.05, 0.1, 0.16, 0xd23b3b, 0, -0.02, 0.12);
    sph(head, 0.035, 0xc4282a, 0.06, 0.02, 0.06);
    cyl(visual, 0.025, 0.03, 0.28, 0xb5524a, -0.08, 0.16, 0.05);
    cyl(visual, 0.025, 0.03, 0.28, 0xb5524a, 0.08, 0.16, 0.05);
    const wingL = box(visual, 0.08, 0.16, 0.28, 0x8d98a0, -0.18, 0.5, 0);
    const wingR = box(visual, 0.08, 0.16, 0.28, 0x8d98a0, 0.18, 0.5, 0);
    return {
      wispY: 1.15,
      tick(time) {
        const peck = Math.sin(time * 2.5) > 0.9 ? 0.7 : 0;
        head.rotation.x = peck;
        wingL.rotation.z = Math.sin(time * 7) * 0.15;
        wingR.rotation.z = -Math.sin(time * 7) * 0.15;
        body.position.y = 0.48 + Math.sin(time * 2) * 0.015;
      },
    };
  },
  tatu: (visual) => {
    sph(visual, 0.22, 0xb08960, 0, 0.22, 0, 1.5, 0.85, 1);
    for (let i = 0; i < 4; i += 1) box(visual, 0.46, 0.05, 0.06, 0x5c4632, 0, 0.3, -0.12 + i * 0.08);
    sph(visual, 0.1, 0xc4987a, 0.28, 0.2, 0, 1.3, 0.8, 0.8);
    sph(visual, 0.05, 0x8a6a45, -0.32, 0.2, 0, 1.4, 0.6, 0.6);
    return {
      wispY: 0.8,
      blob: 0.7,
      tick(time) {
        visual.position.y = Math.abs(Math.sin(time * 3)) * 0.03;
        visual.rotation.x = Math.sin(time * 2) * 0.05;
      },
    };
  },
  quati: (visual) => {
    sph(visual, 0.18, 0x7a4e32, 0, 0.32, 0, 1.5, 0.9, 0.85);
    sph(visual, 0.1, 0x5a3828, 0.28, 0.36, 0, 1.6, 0.75, 0.75);
    box(visual, 0.12, 0.06, 0.08, 0x2a1a12, 0.12, 0.4, 0.08);
    sph(visual, 0.045, 0xe6d2b8, 0, 0.28, 0.08, 1.2, 0.5, 0.8);
    const tail = new THREE.Group();
    visual.add(tail);
    for (let i = 0; i < 7; i += 1) {
      const t = i / 6;
      sph(tail, 0.055 - t * 0.02, i % 2 ? 0x4a2e1c : 0xf0e2c8, -0.1 - t * 0.15, 0.38 + Math.sin(t * 2.4) * 0.28, -0.12 - t * 0.22);
    }
    for (const [x, z] of [[0.12, 0.1], [-0.12, 0.1], [0.12, -0.12], [-0.12, -0.12]]) {
      cyl(visual, 0.03, 0.035, 0.16, 0x5a3828, x, 0.1, z);
    }
    return {
      wispY: 1.05,
      tick(time) { tail.rotation.y = Math.sin(time * 2) * 0.25; },
    };
  },
  joao: (visual) => {
    cyl(visual, 0.06, 0.08, 1.15, 0x6b4a2a, 0, 0.55, 0);
    sph(visual, 0.26, 0xc4844a, 0, 1.28, 0);
    const hole = sph(visual, 0.09, 0x3a2a22, 0, 1.22, 0.2);
    hole.scale.set(1, 0.8, 0.5);
    const bird = new THREE.Group();
    bird.position.set(0, 1.62, 0.16);
    visual.add(bird);
    sph(bird, 0.2, 0xb85a2a, 0, 0, 0, 1.2, 0.95, 1.2);
    sph(bird, 0.12, 0xd7a07a, 0.02, 0.04, 0.1);
    box(bird, 0.06, 0.05, 0.16, 0xf0c14a, 0.04, 0.02, 0.22);
    visual.scale.setScalar(1.15);
    return {
      wispY: 2.25,
      tick(time) { bird.rotation.x = Math.sin(time * 4) > 0.85 ? 0.4 : 0; },
    };
  },
  gralha: (visual) => {
    const bird = perchedBird(visual, 2.95, 0.72, 0x2f6adf, 0x111111);
    return { wispY: 3.5, tick: bird.tick, noBlob: false };
  },
  coruja: (visual) => {
    cyl(visual, 0.07, 0.09, 0.85, 0x6b4a2e, 0, 0.42, 0);
    const body = sph(visual, 0.24, 0xb08960, 0, 1.15, 0.08, 1, 1.05, 0.95);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffe14a });
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), eyeMat);
      eye.position.set(0.08 * side, 1.24, 0.22);
      visual.add(eye);
    }
    box(visual, 0.05, 0.06, 0.08, 0xf0c14a, 0, 1.14, 0.26);
    cyl(visual, 0.025, 0.025, 0.22, 0xc4a574, -0.08, 0.95, 0.1);
    cyl(visual, 0.025, 0.025, 0.22, 0xc4a574, 0.08, 0.95, 0.1);
    return {
      wispY: 1.7,
      tick(time) {
        body.rotation.y = Math.sin(time * 0.8) * 0.7;
        eyeMat.color.setHSL(0.14, 0.9, 0.55 + Math.sin(time * 3) * 0.08);
      },
    };
  },
  graxaim: (visual) => {
    sph(visual, 0.2, 0x8d7b66, 0, 0.38, 0, 1.55, 0.85, 0.8);
    box(visual, 0.22, 0.08, 0.16, 0x5c5148, 0, 0.48, 0);
    sph(visual, 0.1, 0xd9cbb8, 0.26, 0.42, 0, 1.3, 0.8, 0.85);
    sph(visual, 0.05, 0x3a342c, 0.12, 0.52, 0.05);
    sph(visual, 0.05, 0x3a342c, 0.12, 0.52, -0.05);
    const tail = sph(visual, 0.08, 0x8d7b66, -0.34, 0.42, 0, 1.6, 0.7, 0.7);
    sph(visual, 0.045, 0x2a241c, -0.48, 0.46, 0);
    const legs = [];
    for (const [x, z] of [[0.12, 0.14], [-0.1, 0.14], [0.12, -0.16], [-0.12, -0.16]]) {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.28, z);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.22, 6), lambert(0x6e6256));
      leg.position.y = -0.11;
      pivot.add(leg);
      visual.add(pivot);
      legs.push(pivot);
    }
    return {
      wispY: 1.0,
      tick(time, dt, animal) {
        const swing = animal.moving ? Math.sin(time * 10) * 0.5 : 0;
        legs[0].rotation.x = swing;
        legs[1].rotation.x = -swing;
        legs[2].rotation.x = -swing;
        legs[3].rotation.x = swing;
        tail.rotation.z = Math.sin(time * 2) * 0.15;
      },
    };
  },
  capivara: (visual) => {
    sph(visual, 0.38, 0x8a5a32, 0, 0.38, 0, 1.45, 0.85, 1);
    sph(visual, 0.22, 0x7a4e2c, 0.52, 0.48, 0, 1.25, 0.95, 1.15);
    box(visual, 0.24, 0.12, 0.18, 0x6b4428, 0.78, 0.4, 0);
    sph(visual, 0.04, 0x1a1a1a, 0.55, 0.58, 0.14);
    sph(visual, 0.04, 0x1a1a1a, 0.55, 0.58, -0.14);
    sph(visual, 0.05, 0x5c3a22, 0.28, 0.58, 0.1);
    sph(visual, 0.05, 0x5c3a22, 0.28, 0.58, -0.1);
    for (const [x, z] of [[0.22, 0.18], [-0.22, 0.18], [0.22, -0.2], [-0.22, -0.2]]) {
      cyl(visual, 0.06, 0.07, 0.2, 0x6b4428, x, 0.12, z);
    }
    return {
      wispY: 1.15,
      blob: 1.15,
      tick(time) { visual.scale.y = 1 + Math.sin(time * 1.4) * 0.02; },
    };
  },
  garca: (visual) => {
    cyl(visual, 0.02, 0.02, 0.55, 0x222222, -0.06, 0.28, 0);
    cyl(visual, 0.02, 0.02, 0.55, 0x222222, 0.06, 0.28, 0);
    const neck = new THREE.Group();
    neck.position.set(0, 0.62, 0);
    visual.add(neck);
    sph(neck, 0.08, 0xf7f7f2, 0, 0.05, 0);
    sph(neck, 0.06, 0xf7f7f2, 0, 0.2, 0.04);
    sph(neck, 0.07, 0xf7f7f2, 0, 0.34, 0.02);
    box(neck, 0.04, 0.04, 0.22, 0xf0c14a, 0, 0.36, 0.12);
    sph(visual, 0.16, 0xf7f7f2, 0, 0.62, -0.08, 1.1, 0.8, 1.4);
    return {
      wispY: 1.5,
      noBlob: true,
      tick(time) { neck.rotation.x = Math.sin(time * 1.2) * 0.18; },
    };
  },
  jacare: (visual) => {
    sph(visual, 0.18, 0x3f6b3a, 0, 0.16, 0, 2.6, 0.55, 0.9);
    sph(visual, 0.1, 0x4e7a40, 0.55, 0.2, 0, 1.8, 0.45, 0.7);
    box(visual, 0.22, 0.06, 0.16, 0xe2b84a, 0.35, 0.12, 0);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xd6e35a });
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), eyeMat);
      eye.position.set(0.42, 0.28, 0.07 * side);
      visual.add(eye);
    }
    sph(visual, 0.1, 0x2f5a32, -0.55, 0.12, 0, 1.8, 0.4, 0.55);
    return {
      wispY: 0.85,
      noBlob: true,
      tick(time) {
        visual.rotation.z = Math.sin(time * 0.8) * 0.03;
        eyeMat.color.setHSL(0.18, 0.7, 0.5 + Math.sin(time * 4) * 0.12);
      },
    };
  },
  tucano: (visual) => {
    const bird = new THREE.Group();
    bird.position.set(0, 2.62, 0.72);
    visual.add(bird);
    sph(bird, 0.16, 0x1a1a1a, 0, 0, 0, 1.05, 0.95, 1.25);
    sph(bird, 0.09, 0xf4f1e8, 0.08, 0.06, 0.02);
    box(bird, 0.12, 0.08, 0.08, 0xc4282a, 0.02, -0.04, 0.06);
    box(bird, 0.08, 0.1, 0.42, 0x8fbf45, 0.22, 0.05, 0.02);
    box(bird, 0.09, 0.1, 0.1, 0xd32f2f, 0.12, 0.04, 0.02);
    sph(bird, 0.025, 0x4aa3e0, 0.1, 0.08, 0.08);
    return {
      wispY: 3.15,
      tick(time) { bird.rotation.z = Math.sin(time * 1.5) * 0.12; },
    };
  },
  bugio: (visual) => {
    const body = sph(visual, 0.28, 0x8a3e22, 0, 1.55, 0.55, 0.9, 1.15, 0.8);
    sph(visual, 0.14, 0x2a1610, 0, 1.95, 0.72);
    sph(visual, 0.1, 0x4a2418, 0, 1.78, 0.78, 1.1, 0.8, 0.7);
    cyl(visual, 0.035, 0.045, 0.7, 0x6b321c, 0.05, 1.15, 0.35);
    sph(visual, 0.08, 0x4a2418, -0.05, 1.35, 0.15, 0.7, 1.4, 0.7);
    return {
      wispY: 2.4,
      tick(time) {
        body.scale.y = 1.15 + Math.sin(time * 1.6) * 0.04;
      },
    };
  },
};

function perchedBird(visual, y, z, bodyColor, headColor) {
  const bird = new THREE.Group();
  bird.position.set(0, y, z);
  visual.add(bird);
  sph(bird, 0.12, bodyColor, 0, 0, 0, 1, 0.9, 1.25);
  sph(bird, 0.08, headColor, 0.1, 0.06, 0);
  box(bird, 0.03, 0.03, 0.08, 0xf0c14a, 0.16, 0.05, 0);
  box(bird, 0.16, 0.04, 0.1, bodyColor, -0.02, 0.02, 0);
  return { tick(time) { bird.position.y = y + Math.sin(time * 2) * 0.04; } };
}

function sph(parent, r, color, x, y, z, sx = 1, sy = 1, sz = 1) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), lambert(color));
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  parent.add(mesh);
  return mesh;
}

function box(parent, w, h, d, color, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lambert(color));
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function cyl(parent, rt, rb, h, color, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 6), lambert(color));
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function loop() {
  const dt = Math.min(clock.getDelta(), 0.05);
  state.time += dt;
  if (!state.started) state.camYaw = 0.18 + Math.sin(state.time * 0.18) * 0.12;
  updatePlayer(dt);
  updatePeople(dt);
  updateAnimals(dt);
  updateCamera(dt);
  updateFireflies();
  if (waterTex) waterTex.offset.x = state.time * 0.015;
  const reflection = scene.getObjectByName("moon-reflection");
  if (reflection) reflection.material.opacity = 0.26 + Math.sin(state.time * 1.3) * 0.08;
  skyRig.position.copy(camera.position);
  updateHud();
  drawMinimap();
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

const fireflies = makeFireflies();

function makeFireflies() {
  const count = 28;
  const positions = new Float32Array(count * 3);
  const seeds = [];
  const rnd = mulberry32(99);
  for (let i = 0; i < count; i += 1) {
    const home = rnd() < 0.5
      ? [-12 + rnd() * 8, 0.4 + rnd() * 1.1, 12 + rnd() * 3]
      : [-6 + rnd() * 20, 0.3 + rnd(), -4 + rnd() * 2];
    seeds.push({ x: home[0], y: home[1], z: home[2], p: rnd() * Math.PI * 2, r: 0.4 + rnd() * 0.8 });
    positions.set(home, i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({
    color: 0xd8ff6a,
    size: 0.16,
    map: softTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.9,
    fog: false,
  }));
  scene.add(points);
  return { seeds, positions, geo };
}

function updateFireflies() {
  fireflies.seeds.forEach((seed, index) => {
    const i = index * 3;
    fireflies.positions[i] = seed.x + Math.sin(state.time * 0.7 + seed.p) * seed.r;
    fireflies.positions[i + 1] = seed.y + Math.sin(state.time * 1.4 + seed.p) * 0.18;
    fireflies.positions[i + 2] = seed.z + Math.cos(state.time * 0.6 + seed.p) * seed.r;
  });
  fireflies.geo.attributes.position.needsUpdate = true;
}

function updatePlayer(dt) {
  let forward = 0;
  let strafe = 0;
  if (keys.has("w") || keys.has("arrowup")) forward += 1;
  if (keys.has("s") || keys.has("arrowdown")) forward -= 1;
  if (keys.has("d") || keys.has("arrowright")) strafe += 1;
  if (keys.has("a") || keys.has("arrowleft")) strafe -= 1;
  const len = Math.hypot(forward, strafe);
  const moving = state.started && len > 0;
  const speed = state.runLock || keys.has("shift") ? 6.1 : 3.25;
  if (moving) {
    forward /= len;
    strafe /= len;
    const sin = Math.sin(state.camYaw);
    const cos = Math.cos(state.camYaw);
    const dx = (-sin * forward + cos * strafe);
    const dz = (-cos * forward - sin * strafe);
    const prevX = player.root.position.x;
    const prevZ = player.root.position.z;
    let x = prevX + dx * speed * dt;
    let z = prevZ + dz * speed * dt;
    ({ x, z } = resolve(x, z, prevX, prevZ));
    const onBridge = inside(x, z, BRIDGE);
    player.root.position.x = x;
    player.root.position.z = z;
    player.root.position.y = onBridge ? 0.1 : 0;
    player.root.rotation.y = Math.atan2(dx, dz);
    const phase = state.time * (speed > 4 ? 12 : 8);
    const swing = Math.sin(phase) * 0.65;
    player.legL.rotation.x = swing;
    player.legR.rotation.x = -swing;
    player.armL.rotation.x = -swing * 0.7;
    player.armR.rotation.x = swing * 0.7;
    player.visual.position.y = Math.abs(Math.sin(phase)) * 0.045;
  } else if (player) {
    player.legL.rotation.x *= 0.8;
    player.legR.rotation.x *= 0.8;
    player.armL.rotation.x *= 0.8;
    player.armR.rotation.x *= 0.8;
    player.armL.rotation.z *= 0.8;
    player.armR.rotation.z *= 0.8;
    player.visual.position.y *= 0.8;
    if (state.townCheer > 0) {
      player.armR.rotation.z = Math.sin(state.time * 8) * 0.8;
      state.townCheer -= dt;
    }
  }
}

function updatePeople(dt) {
  for (const person of people) {
    if (!person.route) {
      if (state.townCheer > 0 && !person.seated) person.armR.rotation.z = Math.sin(state.time * 8) * 0.7;
      continue;
    }
    const a = person.route[0];
    const b = person.route[1];
    person.routeT += dt * 0.22 * person.routeDir;
    if (person.routeT > 1 || person.routeT < 0) {
      person.routeDir *= -1;
      person.routeT = clamp(person.routeT, 0, 1);
    }
    const x = a[0] + (b[0] - a[0]) * person.routeT;
    const z = a[1] + (b[1] - a[1]) * person.routeT;
    person.root.position.x = x;
    person.root.position.z = z;
    person.root.rotation.y = Math.atan2((b[0] - a[0]) * person.routeDir, (b[1] - a[1]) * person.routeDir);
    const swing = Math.sin(state.time * 6) * 0.45;
    person.legL.rotation.x = swing;
    person.legR.rotation.x = -swing;
    person.armL.rotation.x = -swing * 0.6;
    person.armR.rotation.x = swing * 0.6;
    person.visual.position.y = Math.abs(Math.sin(state.time * 6)) * 0.03;
  }
}

function updateAnimals(dt) {
  let nearest = null;
  for (const animal of animals) {
    if (animal.patrol) updatePatrol(animal, dt);
    if (animal.built.tick) animal.built.tick(state.time, dt, animal);
    const dx = player.root.position.x - animal.root.position.x;
    const dz = player.root.position.z - animal.root.position.z;
    const dist = Math.hypot(dx, dz);
    if (!animal.spotted) {
      const fade = 1 - smoothstep(3.6, 8.5, dist);
      animal.wisp.material.opacity = fade * 0.45;
      animal.wisp.position.y = (animal.built.wispY || 1.15) + Math.sin(state.time * 2 + dist) * 0.08;
      animal.wisp.scale.setScalar(0.22 + fade * 0.16);
      if (state.started && dist < animal.radius) spot(animal);
      else if (!nearest || dist < nearest.dist) nearest = { animal, dist };
    }
  }
  if (!state.started || cardVisibleSticky() || !nearest || nearest.dist > 10) {
    nearEl.hidden = true;
  } else {
    nearEl.hidden = false;
    nearEl.textContent = `Perto: ${nearest.animal.hint}  ·  ${nearest.animal.hintEn}`;
  }
}

function updatePatrol(animal, dt) {
  const path = animal.patrol;
  const target = path[animal.seg];
  const position = animal.root.position;
  const dx = target[0] - position.x;
  const dz = target[1] - position.z;
  const dist = Math.hypot(dx, dz) || 0.0001;
  const step = Math.min(dist, 1.45 * dt);
  position.x += (dx / dist) * step;
  position.z += (dz / dist) * step;
  animal.root.rotation.y = Math.atan2(dx, dz);
  animal.moving = step > 0.001;
  if (dist < 0.08) animal.seg = (animal.seg + 1) % path.length;
}

function spot(animal) {
  animal.spotted = true;
  animal.wisp.visible = false;
  state.found.add(animal.id);
  saveFound();
  const win = state.found.size === ANIMAL_DEFS.length;
  showCard(animal, win);
  updateCount();
  renderJournal();
  chime();
  track("jogo-animal", { animal: animal.id, total: state.found.size });
  if (win) {
    state.townCheer = 4;
    track("jogo-completo");
  }
}

function updateCamera(dt) {
  const aim = new THREE.Vector3(player.root.position.x, 0.9, player.root.position.z);
  const cosPitch = Math.cos(state.camPitch);
  const offset = new THREE.Vector3(
    Math.sin(state.camYaw) * cosPitch,
    Math.sin(state.camPitch),
    Math.cos(state.camYaw) * cosPitch,
  );
  const desired = pullCamera(aim, offset, state.camDist);
  const k = state.camReady ? 1 - Math.exp(-5 * dt) : 1;
  camera.position.lerp(desired, k);
  state.camReady = true;
  camera.lookAt(aim);
}

function pullCamera(origin, direction, distance) {
  let nearest = distance;
  for (const box of boxes) {
    const hit = rayBox(origin.x, origin.y, origin.z, direction.x, direction.y, direction.z, box, distance);
    if (hit != null && hit < nearest) nearest = hit;
  }
  const used = clamp(nearest - 0.35, 2.3, distance);
  return origin.clone().addScaledVector(direction, used);
}

function rayBox(ox, oy, oz, dx, dy, dz, box, maxT) {
  const mins = [box.minX, 0, box.minZ];
  const maxs = [box.maxX, box.h || 3, box.maxZ];
  const origin = [ox, oy, oz];
  const dir = [dx, dy, dz];
  let tmin = 0;
  let tmax = maxT;
  for (let i = 0; i < 3; i += 1) {
    if (Math.abs(dir[i]) < 1e-6) {
      if (origin[i] < mins[i] || origin[i] > maxs[i]) return null;
    } else {
      let t1 = (mins[i] - origin[i]) / dir[i];
      let t2 = (maxs[i] - origin[i]) / dir[i];
      if (t1 > t2) {
        const swap = t1;
        t1 = t2;
        t2 = swap;
      }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
  }
  return tmin;
}

function resolve(x, z, prevX, prevZ) {
  const radius = 0.34;
  for (let pass = 0; pass < 3; pass += 1) {
    for (const box of boxes) {
      const closestX = clamp(x, box.minX, box.maxX);
      const closestZ = clamp(z, box.minZ, box.maxZ);
      let dx = x - closestX;
      let dz = z - closestZ;
      const d2 = dx * dx + dz * dz;
      if (d2 >= radius * radius) continue;
      if (d2 < 1e-8) {
        const left = x - box.minX;
        const right = box.maxX - x;
        const near = z - box.minZ;
        const far = box.maxZ - z;
        const min = Math.min(left, right, near, far);
        if (min === left) x = box.minX - radius;
        else if (min === right) x = box.maxX + radius;
        else if (min === near) z = box.minZ - radius;
        else z = box.maxZ + radius;
        continue;
      }
      const d = Math.sqrt(d2);
      x += (dx / d) * (radius - d);
      z += (dz / d) * (radius - d);
    }
    for (const circle of circles) {
      let dx = x - circle.x;
      let dz = z - circle.z;
      let d = Math.hypot(dx, dz);
      const min = radius + circle.r;
      if (d < min) {
        if (d < 1e-5) {
          dx = 1;
          dz = 0;
          d = 1;
        }
        x += (dx / d) * (min - d);
        z += (dz / d) * (min - d);
      }
    }
  }
  if (wet(x, z)) {
    if (!wet(x, prevZ)) z = prevZ;
    else if (!wet(prevX, z)) x = prevX;
    else {
      x = prevX;
      z = prevZ;
    }
  }
  x = clamp(x, BOUNDS.minX, BOUNDS.maxX);
  z = clamp(z, BOUNDS.minZ, BOUNDS.maxZ);
  return { x, z };
}

function wet(x, z) {
  return inside(x, z, RIVER) && !inside(x, z, BRIDGE);
}

function inside(x, z, rect) {
  return x > rect.minX && x < rect.maxX && z > rect.minZ && z < rect.maxZ;
}

function updateHud() {
  if (!state.cardSticky && !card.hidden && state.time > state.cardUntil) hideCard();
}

function cardVisibleSticky() {
  return state.cardSticky && !card.hidden;
}

function showCard(animal, win) {
  document.querySelector("#card-kicker").textContent = win ? "12 de 12 · caderno completo" : "Encontrou";
  document.querySelector("#card-title").textContent = win ? "A noite inteira te conhece" : animal.name;
  document.querySelector("#card-en").textContent = win ? "The whole night knows you" : animal.en;
  document.querySelector("#card-sci").textContent = win ? "Sul do Brasil" : animal.sci;
  document.querySelector("#card-fact").textContent = win
    ? "Os doze animais do Sul estão no caderno. Pode continuar andando pelo povoado."
    : animal.fact;
  document.querySelector("#card-fact-en").textContent = win
    ? "All twelve animals of the south are in the notebook. Keep walking the town."
    : animal.factEn;
  document.querySelector("#card-dismiss").hidden = !win;
  card.hidden = false;
  state.cardSticky = win;
  state.cardUntil = state.time + 8;
}

function hideCard() {
  card.hidden = true;
  state.cardSticky = false;
}

function updateCount() {
  countEl.textContent = `${state.found.size} de ${ANIMAL_DEFS.length}`;
}

function updateWho() {
  const outfit = OUTFITS[state.outfit];
  whoEl.textContent = `Você é a ${outfit.name}`;
}

function cycleOutfit() {
  setOutfit((state.outfit + 1) % OUTFITS.length);
}

function setOutfit(index) {
  const position = player.root.position.clone();
  const rotation = player.root.rotation.y;
  scene.remove(player.root);
  player = spawnPlayer(index);
  player.root.position.copy(position);
  player.root.rotation.y = rotation;
  state.outfit = index;
  updateWho();
}

function toggleJournal(force) {
  journal.hidden = typeof force === "boolean" ? !force : !journal.hidden;
}

function renderJournal() {
  const list = document.querySelector("#journal-list");
  list.replaceChildren();
  for (const animal of animals) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = animal.spotted ? "note found" : "note";
    const title = document.createElement("strong");
    title.textContent = animal.spotted ? animal.name : "Ainda escondido";
    const detail = document.createElement("span");
    detail.textContent = animal.spotted ? `${animal.en} · ${animal.fact}` : `${animal.hint} · ${animal.hintEn}`;
    button.append(title, detail);
    button.addEventListener("click", () => {
      if (animal.spotted) showCard(animal, false);
    });
    list.append(button);
  }
}

function resetJournal() {
  if (!confirm("Apagar os animais encontrados neste navegador?")) return;
  state.found = new Set();
  saveFound();
  for (const animal of animals) {
    animal.spotted = false;
    animal.wisp.visible = true;
  }
  updateCount();
  renderJournal();
  hideCard();
}

function drawMinimap() {
  const w = minimap.width;
  const h = minimap.height;
  mapCtx.clearRect(0, 0, w, h);
  mapCtx.fillStyle = "#163222";
  mapCtx.fillRect(0, 0, w, h);
  const riverA = worldToMap(RIVER.minX, RIVER.minZ);
  const riverB = worldToMap(RIVER.maxX, RIVER.maxZ);
  mapCtx.fillStyle = "#1d78aa";
  mapCtx.fillRect(riverA[0], riverA[1], riverB[0] - riverA[0], riverB[1] - riverA[1]);
  const bridgeA = worldToMap(BRIDGE.minX, BRIDGE.minZ);
  const bridgeB = worldToMap(BRIDGE.maxX, BRIDGE.maxZ);
  mapCtx.fillStyle = "#c47a32";
  mapCtx.fillRect(bridgeA[0], bridgeA[1], bridgeB[0] - bridgeA[0], bridgeB[1] - bridgeA[1]);
  mapCtx.fillStyle = "#e25a1c";
  for (const house of mapHouses) {
    const a = worldToMap(house.minX, house.minZ);
    const b = worldToMap(house.maxX, house.maxZ);
    mapCtx.fillRect(a[0], a[1], Math.max(2, b[0] - a[0]), Math.max(2, b[1] - a[1]));
  }
  for (const animal of animals) {
    if (!animal.spotted) continue;
    const [sx, sy] = worldToMap(animal.root.position.x, animal.root.position.z);
    mapCtx.fillStyle = "#f0c14a";
    mapCtx.beginPath();
    mapCtx.arc(sx, sy, 2.4, 0, Math.PI * 2);
    mapCtx.fill();
  }
  const [px, py] = worldToMap(player.root.position.x, player.root.position.z);
  const face = player.root.rotation.y;
  mapCtx.fillStyle = "#f6f1e4";
  mapCtx.beginPath();
  mapCtx.moveTo(px + Math.sin(face) * 6, py + Math.cos(face) * 6);
  mapCtx.lineTo(px + Math.sin(face + 2.4) * 4, py + Math.cos(face + 2.4) * 4);
  mapCtx.lineTo(px + Math.sin(face - 2.4) * 4, py + Math.cos(face - 2.4) * 4);
  mapCtx.closePath();
  mapCtx.fill();
}

function worldToMap(x, z) {
  const minX = -24;
  const maxX = 28;
  const minZ = -30;
  const maxZ = 18;
  const pad = 10;
  const sx = pad + ((x - minX) / (maxX - minX)) * (minimap.width - pad * 2);
  const sy = pad + ((z - minZ) / (maxZ - minZ)) * (minimap.height - pad * 2);
  return [sx, sy];
}

function ensureAudio() {
  if (state.audio || state.muted) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(ctx.destination);

  const musicBus = ctx.createGain();
  musicBus.gain.value = 0.0001;
  musicBus.connect(master);

  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 4600;
  filter.Q.value = 9;
  const gain = ctx.createGain();
  gain.gain.value = 0.008;
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  noise.start();

  startNightMusic(ctx, musicBus);
  const now = ctx.currentTime;
  musicBus.gain.setValueAtTime(0.0001, now);
  musicBus.gain.exponentialRampToValueAtTime(0.42, now + 3.2);

  state.audio = { ctx, master, musicBus };
  ctx.resume();
}

/** Soft looping night lullaby (original Web Audio score — no external track). */
function startNightMusic(ctx, dest) {
  const pad = ctx.createGain();
  pad.gain.value = 0.22;
  pad.connect(dest);

  const melody = ctx.createGain();
  melody.gain.value = 0.55;
  melody.connect(dest);

  [[110, 0.045], [164.81, 0.028], [220, 0.018]].forEach(([freq, level], index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = index === 0 ? "sine" : "triangle";
    osc.frequency.value = freq;
    gain.gain.value = level;
    osc.connect(gain);
    gain.connect(pad);
    osc.start();
  });

  const chords = [
    [220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66],
    [174.61, 220.0, 261.63],
    [164.81, 207.65, 246.94],
  ];
  const tune = [
    440.0, 523.25, 659.25, 587.33,
    523.25, 440.0, 392.0, 440.0,
    523.25, 587.33, 659.25, 784.0,
    659.25, 523.25, 493.88, 440.0,
  ];

  let chordIndex = 0;
  let noteIndex = 0;
  let nextChord = ctx.currentTime + 0.4;
  let nextNote = ctx.currentTime + 1.6;

  const tick = () => {
    if (!state.audio || state.audio.ctx !== ctx) return;
    const t = ctx.currentTime;
    if (t >= nextChord) {
      const chord = chords[chordIndex % chords.length];
      chordIndex += 1;
      chord.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = nextChord + i * 0.04;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.035, start + 0.8);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 7.4);
        osc.connect(gain);
        gain.connect(pad);
        osc.start(start);
        osc.stop(start + 7.6);
      });
      nextChord += 6.4;
    }
    if (t >= nextNote) {
      const freq = tune[noteIndex % tune.length];
      noteIndex += 1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const start = Math.max(nextNote, t + 0.01);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.045, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.35);
      osc.connect(gain);
      gain.connect(melody);
      osc.start(start);
      osc.stop(start + 1.45);
      nextNote += noteIndex % 4 === 0 ? 2.05 : 1.15;
    }
    state.audio.musicTimer = window.setTimeout(tick, 180);
  };
  tick();
}

function chime() {
  if (!state.audio || state.muted) return;
  const { ctx, master, musicBus } = state.audio;
  const now = ctx.currentTime;
  if (musicBus) {
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), now);
    musicBus.gain.linearRampToValueAtTime(0.18, now + 0.05);
    musicBus.gain.linearRampToValueAtTime(0.42, now + 1.2);
  }
  [523.25, 659.25, 783.99].forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const start = now + index * 0.07;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.05, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
    osc.connect(gain);
    gain.connect(master);
    osc.start(start);
    osc.stop(start + 0.5);
  });
}

function toggleMute() {
  state.muted = !state.muted;
  localStorage.setItem(MUTE_KEY, state.muted ? "1" : "0");
  if (!state.muted) ensureAudio();
  if (state.audio) {
    state.audio.master.gain.value = state.muted ? 0 : 1;
    if (!state.muted) state.audio.ctx.resume();
  }
  applyMuteLabel();
}

function applyMuteLabel() {
  const button = document.querySelector("#btn-sound");
  button.textContent = state.muted ? "Som: não" : "Som: sim";
  button.setAttribute("aria-pressed", state.muted ? "false" : "true");
}

function loadFound() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

function saveFound() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify([...state.found]));
  } catch {
    /* private mode */
  }
}

function checkPlacement() {
  const warnings = [];
  for (const animal of animals) {
    if (["garca", "jacare", "gralha", "tucano", "bugio"].includes(animal.id)) continue;
    if (blocked(animal.root.position.x, animal.root.position.z)) warnings.push(animal.id);
  }
  if (animalPatrolBlocked()) warnings.push("graxaim-path");
  if (warnings.length) {
    console.warn("Placement", warnings.join(","));
    document.body.dataset.warnings = warnings.join(",");
  }
}

function animalPatrolBlocked() {
  const fox = animals.find((animal) => animal.id === "graxaim");
  return fox.patrol.some(([x, z]) => blocked(x, z));
}

function blocked(x, z) {
  if (boxes.some((box) => x > box.minX && x < box.maxX && z > box.minZ && z < box.maxZ)) return true;
  if (circles.some((circle) => Math.hypot(x - circle.x, z - circle.z) < circle.r)) return true;
  return wet(x, z);
}

function scatter(geo, color, spots) {
  if (!spots.length) return;
  const mesh = new THREE.InstancedMesh(geo, lambert(color), spots.length);
  const dummy = new THREE.Object3D();
  spots.forEach((spot, index) => {
    dummy.position.set(spot[0], spot[1], spot[2]);
    dummy.rotation.y = spot[3] || 0;
    dummy.scale.setScalar(spot[4] || 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  scene.add(mesh);
}

function addBlob(parent, scale) {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.36, 14),
    new THREE.MeshBasicMaterial({ color: 0x0c1a12, transparent: true, opacity: 0.24, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.05;
  mesh.scale.setScalar(scale);
  parent.add(mesh);
  return mesh;
}

function makeWisp() {
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: softTex,
    color: 0xffe7a0,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0,
    fog: false,
  }));
  return sprite;
}

function makeSoftTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const g = canvas.getContext("2d");
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.45, "rgba(255,255,255,0.55)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWaterTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const g = canvas.getContext("2d");
  const wash = g.createLinearGradient(0, 0, 0, 128);
  wash.addColorStop(0, "#1a6f9c");
  wash.addColorStop(0.5, "#145a86");
  wash.addColorStop(1, "#1e7eae");
  g.fillStyle = wash;
  g.fillRect(0, 0, 256, 128);
  g.strokeStyle = "rgba(186, 230, 246, 0.35)";
  g.lineWidth = 2;
  for (let y = 10; y < 128; y += 16) {
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= 256; x += 16) g.lineTo(x, y + Math.sin(x * 0.08 + y) * 3);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  return tex;
}

function polkaMaterial(base, dot) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const g = canvas.getContext("2d");
  g.fillStyle = `#${new THREE.Color(base).getHexString()}`;
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = `#${new THREE.Color(dot).getHexString()}`;
  for (const [x, y] of [[16, 16], [48, 18], [32, 40], [10, 46], [54, 46]]) {
    g.beginPath();
    g.arc(x, y, 5, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide });
}

function lambert(color, flat = false) {
  const key = `${color}:${flat ? 1 : 0}`;
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshLambertMaterial({ color, flatShading: flat }));
  }
  return matCache.get(key);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function random() {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0, edge1, value) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function boot() {
  try {
    initWorld();
    player = spawnPlayer(0);
    updateWho();
    updateCount();
    renderJournal();
    applyMuteLabel();
    if (new URLSearchParams(location.search).has("play")) startGame();
    updateCamera(1 / 60);
    skyRig.position.copy(camera.position);
    renderer.render(scene, camera);
    window.__gpisJogoAberto = true;
    track("jogo-carregou");
    requestAnimationFrame(loop);
  } catch (error) {
    console.error(error);
    trackError(error && error.message);
    if (typeof window.__gpisAviso === "function") window.__gpisAviso();
    else {
      errorEl.hidden = false;
      errorEl.textContent = error && error.stack ? error.stack : String(error);
    }
  }
}

boot();
