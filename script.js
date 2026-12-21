const scene = new THREE.Scene();
scene.background = new THREE.Color(0xecd5da);
const camera = new THREE.PerspectiveCamera(60, 1, .1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.prepend(renderer.domElement);
function resize() {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener("pointerdown", () => {
  try { screen.orientation.lock("landscape").catch(() => {}); } catch (e) {}
}, { once: true });
addEventListener("resize", resize); resize();
scene.add(new THREE.HemisphereLight(0xffffff, 0xb08a96, .9));
const light = new THREE.DirectionalLight(0xffffff, .35); light.position.set(4, 8, 6); scene.add(light);

// ground
for (let x = -9; x <= 9; x++) for (let z = -10; z <= 8; z++)
  box(scene, 1, .2, 1, (x + z) % 2 ? 0xb9c99a : 0xaebf8e, x, -.1, z);
// dirt island under the grass
for (let layer = 0; layer < 4; layer++)
  for (let x = -9 + layer * 2; x <= 9 - layer * 2; x++)
    for (let z = -10 + layer * 2; z <= 8 - layer * 2; z++)
      if (layer < 3 || Math.random() < .6)
        box(scene, 1, 1, 1, [0x8a5a44, 0x7a4c3a, 0x99684e][Math.random() * 3 | 0], x, -.7 - layer, z);
// fence
const wood = 0x9b6a4c;
for (let x = -9.4; x <= 9.5; x += 1.88) [-10.4, 8.4].forEach(z => box(scene, .2, 1, .2, wood, x, .5, z));
for (let z = -8.52; z < 8; z += 1.88) [-9.4, 9.4].forEach(x => box(scene, .2, 1, .2, wood, x, .5, z));
[.45, .8].forEach(y => {
  [-10.4, 8.4].forEach(z => box(scene, 18.8, .12, .1, wood, 0, y, z));
  [-9.4, 9.4].forEach(x => box(scene, .1, .12, 18.8, wood, x, y, -1));
});
// stars and spirals all around the sky
const spiral = c => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(
  Array.from({ length: 40 }, (_, i) => new THREE.Vector3(Math.cos(i * .45) * i * .025, Math.sin(i * .45) * i * .025, 0))
), 80, .09, 5), new THREE.MeshBasicMaterial({ color: c }));
const shades = [0xb01e3c, 0x7a1f3d, 0xc98ca0, 0x8d5a97, 0xd9772f, 0xfff4ec];
for (let i = 0; i < 110; i++) {
  const c = shades[i % shades.length];
  const s = i % 4 ? makeStar(.25 + Math.random() * .45, c) : spiral(c);
  const a = i * 2.39996, up = -.05 + (i + .5) / 110 * .95, r = 24, f = Math.sqrt(1 - up * up);
  s.position.set(Math.cos(a) * f * r, up * r + 1, Math.sin(a) * f * r);
  s.lookAt(0, 1, 0); scene.add(s);
}
[0xa8626e, 0xab95a6, 0xe3b294, 0x947488, 0xd68c5c].forEach((c, i) => {
  const r = 7 - i * .7;
  const t = new THREE.Mesh(new THREE.TorusGeometry(r, .3, 4, 40, Math.PI), mat(c));
  t.position.set(-7, 0, -14); scene.add(t);
});
const sun = new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), new THREE.MeshBasicMaterial({ color: 0xd9772f }));
sun.position.set(7, 7, -14); scene.add(sun);

// blossom house (door faces the player)
const pink = 0xf2b5bb, stone = 0xeee9e2, plank = 0xf6cdc6, petals = [0xf7bfd3, 0xf2a7c3, 0xfbd5e2];
const petal = () => petals[Math.random() * 3 | 0];
box(scene, .4, 2.8, 5, pink, -3, 1.4, -6);
box(scene, .4, 2.8, 5, pink, 3, 1.4, -6);
box(scene, 6.4, 2.8, .4, pink, 0, 1.4, -8.5);
const front = [box(scene, 2.4, 2.8, .4, pink, -2, 1.4, -3.5), box(scene, 2.4, 2.8, .4, pink, 2, 1.4, -3.5),
  box(scene, 1.6, .4, .4, stone, 0, 2.8, -3.5)];
[-2, 2].forEach(x => {
  front.push(box(scene, 1.4, 1.3, .06, 0xbfe0ea, x, 1.5, -3.27), box(scene, .08, 1.3, .08, 0x6f8592, x, 1.5, -3.22),
    box(scene, 1.4, .08, .08, 0x6f8592, x, 1.5, -3.22), box(scene, 1.8, .2, .5, stone, x, 2.35, -3.2));
});
[-1.05, 1.05].forEach(x => front.push(box(scene, .22, .3, .22, 0xffc85a, x, 2.2, -3.15)));
const roof = [];
for (let i = 0; i < 6; i++) {
  const w = 7.4 - i * 1.3, y = 3 + i * .4;
  roof.push(box(scene, w, .4, 5.4, i % 2 ? plank : 0xf0bdb8, 0, y, -6));
  [-1, 1].forEach(s => roof.push(box(scene, .7, .42, 5.8, stone, s * (w / 2 - .3), y + .02, -6)));
}
for (let i = 0; i < 30; i++)
  roof.push(box(scene, .35, .35, .35, petal(), -2.7 + Math.random() * 1.8, 3.7 + Math.random() * .8, -3.4 - Math.random()));
// bushes, path and cherry trees
for (let i = 0; i < 60; i++) {
  const side = i % 2 ? 1 : -1;
  box(scene, .4, .4, .4, petal(), side * (1.7 + Math.random() * 1.6), .2 + Math.random() * .5, -3 + Math.random() * .4);
}
for (let z = -3; z <= 3; z++) box(scene, 1.4, .04, 1, 0xd2a866, 0, .02, z);
const trees = [[-7.5, -8.5], [7.5, -8.5], [-7.8, -2], [7.8, -2], [-7.5, 5.5], [7.5, 5.5]];
trees.forEach(([x, z]) => {
  box(scene, .7, 3, .7, 0x4a2c30, x, 1.5, z);
  for (let i = 0; i < 70; i++)
    box(scene, .7, .7, .7, petal(), x + (Math.random() - .5) * 3, 3 + Math.random() * 1.6, z + (Math.random() - .5) * 3);
});
const door = box(scene, 1.6, 2.6, .25, 0xe89ca8, 0, 1.3, -3.5);
const cake = makeCake(); cake.position.set(0, 0, -7); scene.add(cake);

const ore = makeOddBlock(); ore.position.set(-4, .6, 0); scene.add(ore);
const girl = makeGirl(); girl.position.set(0, 0, 4); scene.add(girl);

const $ = s => document.querySelector(s);
const hint = t => $("#hint").textContent = t;
hint("Mine the odd block to find the house key");
let hits = 0, swing = 0, party = false, walk = 0, vy = 0, onGround = true;
function jump() {
  console.log("jump!", onGround);
  if (onGround) { vy = 7.5; onGround = false; }
}
const keys = {}, confetti = [];

const ray = new THREE.Raycaster(), aim = new THREE.Vector3();
function mine() {
  swing = .3;
  camera.getWorldDirection(aim);
  girl.rotation.y = Math.atan2(aim.x, aim.z);
  if (hits >= 4) return;
  ray.set(camera.position, aim);
  if (!ray.intersectObject(ore).length) return hint("Put the + on the odd block, then mine");
  if (Math.hypot(girl.position.x - ore.position.x, girl.position.z - ore.position.z) > 4) return hint("Walk a little closer to the block");
  hits++; ore.scale.setScalar(1 - hits * .1);
  if (hits === 4) { scene.remove(ore); door.visible = false; hint("You found the key! Go inside the house"); }
  else hint("Keep mining! " + (4 - hits) + " to go");
}
function celebrate() {
  party = true;
  cake.flames.forEach(f => setTimeout(() => f.visible = false, 1500));
  for (let i = 0; i < 80; i++) {
    const s = makeStar(.12, [0xc06c84, 0xd9772f, 0x8d7394, 0xffffff][i % 4]);
    s.position.set(Math.random() * 6 - 3, 3 + Math.random() * 4, -8 + Math.random() * 5);
    scene.add(s); confetti.push(s);
  }
  $("#card h1").textContent = "Happy 21st!";
  $("#card p").textContent = CONFIG.message;
  $("#card").hidden = false; hint("");
}
$("#close").onclick = () => $("#card").hidden = true;

const map = { ArrowUp: "up", w: "up", ArrowDown: "down", s: "down", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" };
addEventListener("keydown", e => {
  const k = map[e.key] || map[e.key.toLowerCase()];
  if (k) { keys[k] = true; e.preventDefault(); }
  if (e.key === "Enter" && !e.repeat) { e.preventDefault(); mine(); }
  if (e.key === " ") { e.preventDefault(); if (!e.repeat) jump(); }
});
addEventListener("keyup", e => keys[map[e.key] || map[e.key.toLowerCase()]] = false);
addEventListener("blur", () => Object.keys(keys).forEach(k => keys[k] = false));
document.querySelectorAll("#pad button").forEach(b => {
  b.onpointerdown = () => keys[b.dataset.k] = true;
  b.onpointerup = b.onpointerleave = b.onpointercancel = () => keys[b.dataset.k] = false;
});
$("#mine").onpointerdown = mine;
$("#jump").onpointerdown = e => { e.preventDefault(); jump(); };
function blocked(x, z) {
  if (x < -9 || x > 9 || z < -10 || z > 8) return true;
  if (trees.some(([a, b]) => Math.hypot(x - a, z - b) < .7)) return true;
  if (hits < 4 && Math.hypot(x + 4, z) < 1) return true;
  if (Math.abs(x) < 1.1 && Math.abs(z + 7) < .9) return true;        // cake
  if (z > -8.9 && z < -3.1 && Math.abs(Math.abs(x) - 3) < .5) return true; // sides
  if (Math.abs(z + 8.5) < .5 && Math.abs(x) < 3.4) return true;      // back
  if (Math.abs(z + 3.5) < .45 && Math.abs(x) < 3.4) return hits < 4 || Math.abs(x) > .5; // front
  return false;
}
let yaw = 0, pitch = .3, drag = null, holdTimer;
const tilt = d => pitch = Math.max(-.7, Math.min(1, pitch + d));
const view = renderer.domElement;
const stopHold = () => { clearTimeout(holdTimer); clearInterval(holdTimer); };
view.addEventListener("pointerdown", e => {
  if (drag || e.button) return;
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, held: false };
  view.setPointerCapture(e.pointerId);
  holdTimer = setTimeout(() => {
    drag.held = true; mine(); holdTimer = setInterval(mine, 400);
  }, 350);
});
view.addEventListener("pointermove", e => {
  if (!drag || e.pointerId !== drag.id) return;
  const mx = e.clientX - drag.x, my = e.clientY - drag.y;
  drag.moved += Math.abs(mx) + Math.abs(my); drag.x = e.clientX; drag.y = e.clientY;
  yaw -= mx * .008; tilt(my * .005);
  if (drag.moved > 10 && !drag.held) stopHold();
});
const release = e => {
  if (!drag || e.pointerId !== drag.id) return;
  stopHold();
  if (e.type === "pointerup" && !drag.held && drag.moved <= 10) mine();
  drag = null;
};
view.addEventListener("pointerup", release);
view.addEventListener("pointercancel", release);
view.addEventListener("contextmenu", e => e.preventDefault());
addEventListener("wheel", e => tilt(e.deltaY * .001));
addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "q") yaw -= .2;
  if (e.key.toLowerCase() === "e") yaw += .2;
});
$("#note").onclick = () => $("#note").remove();
const clock = new THREE.Clock();
camera.position.set(0, 5, 11);
(function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), .05), p = girl.position;
  let dx = !!keys.right - !!keys.left, dz = !!keys.down - !!keys.up;
  if (dx || dz) {
    // walk relative to where the camera is looking
    [dx, dz] = [dx * Math.cos(yaw) + dz * Math.sin(yaw), dz * Math.cos(yaw) - dx * Math.sin(yaw)];
    const n = 4 * dt / Math.hypot(dx, dz);
    if (!blocked(p.x + dx * n, p.z)) p.x += dx * n;
    if (!blocked(p.x, p.z + dz * n)) p.z += dz * n;
    girl.rotation.y = Math.atan2(dx, dz); walk += dt * 10;
  }
  vy -= 20 * dt;
  p.y += vy * dt;
  if (p.y <= 0) { p.y = 0; vy = 0; onGround = true; }
  const a = dx || dz ? Math.sin(walk) * .7 : 0;
  girl.legs[0].rotation.x = girl.arms[0].rotation.x = a;
  girl.legs[1].rotation.x = -a;
  swing = Math.max(0, swing - dt);
  girl.arms[1].rotation.x = swing ? -Math.sin(swing / .3 * Math.PI) * 2 : -a;
  const inside = Math.abs(p.x) < 3 && p.z < -3.5;
  roof.concat(front).forEach(m => m.visible = !inside);
  const far = inside ? 5 : 7, c = Math.cos(pitch);
  const look = new THREE.Vector3(-Math.sin(yaw) * c, -Math.sin(pitch), -Math.cos(yaw) * c);
  const goal = new THREE.Vector3(p.x, 2.2 + p.y * .5, p.z).addScaledVector(look, -far);
  goal.y = Math.max(.6, goal.y);
  camera.position.lerp(goal, .2);
  camera.lookAt(look.add(camera.position));
  if (inside && !party && p.z < -5) celebrate();
  confetti.forEach(s => { s.position.y -= dt; s.rotation.y += dt * 3; if (s.position.y < 0) s.position.y = 6; });
  renderer.render(scene, camera);
})();
