// Change these to make it hers
const CONFIG = {
  name: "Bestie",
  message: `YOO!! FINALLY YOU ARE 21🤧
you made it little poochie
you were my bestie the entire year even though we had our ups and downs
but no one can match my freak if not you
so HAPPY BIRTHDAY TO YOUU!!!`,
  hair: 0x17131a, skin: 0xf6d2b8, top: 0x1d2a4d
};
const mat = c => new THREE.MeshLambertMaterial({ color: c });
function box(parent, w, h, d, c, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
  m.position.set(x, y, z); parent.add(m); return m;
}
function texture(draw) {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  draw(cv.getContext("2d"));
  return new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(cv) });
}
function makeGirl() {
  const g = new THREE.Group(), C = CONFIG;
  const limb = (x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); g.add(p); return p; };
  const checks = texture(x => {
    x.fillStyle = "#e9e3d3"; x.fillRect(0, 0, 128, 128);
    x.fillStyle = "rgba(40,36,34,.45)";
    for (let i = 0; i < 128; i += 42) { x.fillRect(i, 0, 21, 128); x.fillRect(0, i, 128, 21); }
  });
  g.legs = [limb(-.17, .7), limb(.17, .7)];
  g.legs.forEach(l => box(l, .3, .7, .3, 0xffffff, 0, -.35, 0).material = checks);
  const bear = texture(x => {
    const dot = (c, a, b, r) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
    const tri = (c, p) => { x.fillStyle = c; x.beginPath(); p.forEach((v, i) => x[i ? "lineTo" : "moveTo"](...v)); x.fill(); };
    x.fillStyle = "#1d2a4d"; x.fillRect(0, 0, 128, 128);
    tri("#6b6f7d", [[30, 128], [38, 76], [64, 68], [90, 76], [98, 128]]);
    tri("#fff", [[50, 72], [78, 72], [64, 108]]);
    tri("#b0283c", [[60, 76], [68, 76], [71, 100], [64, 108], [57, 100]]);
    dot("#b98255", 44, 28, 11); dot("#b98255", 84, 28, 11); dot("#b98255", 64, 48, 27);
    dot("#ecd3b0", 64, 58, 13); dot("#222", 53, 42, 4); dot("#222", 75, 42, 4); dot("#222", 64, 53, 5);
  });
  const navy = mat(C.top);
  box(g, .7, .7, .4, C.top, 0, 1.05, 0).material = [navy, navy, navy, navy, bear, navy];
  g.arms = [limb(-.47, 1.38), limb(.47, 1.38)];
  g.arms.forEach(a => { box(a, .23, .58, .31, C.top, 0, -.29, 0); box(a, .2, .14, .26, C.skin, 0, -.65, 0); });
  box(g, .7, .7, .7, C.skin, 0, 1.75, 0);
  box(g, .8, .2, .8, C.hair, 0, 2.15, 0);
  box(g, .8, 1.05, .22, C.hair, 0, 1.6, -.34);
  [-.39, .39].forEach(x => box(g, .1, 1, .52, C.hair, x, 1.6, -.08));
  [-.27, -.14, 0, .14, .27].forEach((x, i) => box(g, .12, i % 2 ? .2 : .16, .06, C.hair, x, 2.01, .37));
  [-.17, .17].forEach(x => {
    box(g, .09, .09, .02, 0x2a1c20, x, 1.77, .36);
    [[0, .1, .26, .025], [0, -.1, .26, .025], [-.12, 0, .025, .22], [.12, 0, .025, .22]]
      .forEach(([a, b, w, h]) => box(g, w, h, .02, 0xc9b6ac, x + a, 1.77 + b, .39));
  });
  box(g, .09, .025, .02, 0xc9b6ac, 0, 1.8, .39);
  box(g, .2, .05, .02, 0xc4606c, 0, 1.55, .36);
  const axe = new THREE.Group(); g.arms[1].add(axe);
  box(axe, .08, .08, .6, 0x8a5a3c, 0, -.65, .3);
  box(axe, .1, .5, .12, 0x9aa0b0, 0, -.65, .6);
  return g;
}
function makeStar(size, c) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? size * .45 : size;
    s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
  }
  return new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
}
function makeOddBlock() {
  const m = texture(x => {
    const r = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
    for (let i = 0; i < 8; i++) r(i % 2 ? "#fff" : "#c8283c", 0, i * 16, 128, 16);
    r("#1f3f8f", 28, 76, 72, 52); r("#fff", 50, 76, 28, 30); r("#d8202c", 59, 80, 10, 42);
    r("#eebc98", 40, 28, 48, 48); r("#f2d060", 34, 14, 62, 20); r("#f2d060", 34, 28, 10, 24);
    r("#333", 49, 46, 9, 5); r("#333", 71, 46, 9, 5); r("#a05050", 54, 63, 21, 4);
    r("#c99a80", 44, 56, 6, 3); r("#c99a80", 79, 56, 6, 3);
  });
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), m);
  return b;
}
function makeCake() {
  const g = new THREE.Group();
  box(g, 1.4, .6, 1, 0x8a5a3c, 0, .3, 0);
  box(g, 1.1, .4, .8, 0xf2b8c6, 0, .8, 0);
  box(g, 1.14, .12, .84, 0xfff6f0, 0, 1.02, 0);
  g.flames = [-.35, 0, .35].map(x => {
    box(g, .08, .3, .08, 0x8d7394, x, 1.22, 0);
    return box(g, .12, .16, .12, 0xffa630, x, 1.46, 0);
  });
  return g;
}
