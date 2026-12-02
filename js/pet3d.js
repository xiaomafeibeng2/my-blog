/* ============================================================
   电子宠物「喵」— 3D 渲染层（Three.js）
   · 程序化建模：不依赖任何外部模型文件，条纹用 CanvasTexture 生成
   · 与 js/pet.js 的状态逻辑联动：监听 pet:act / pet:state 事件
   · three.min.js 加载失败时自动退回 2D SVG，不影响可用性
   ============================================================ */
(function () {
  "use strict";

  var THREE = window.THREE;
  var host = document.getElementById("petScene3d");
  var api = window.PetAPI;

  if (!THREE || !host || !api) {
    /* 降级：让 2D 版本继续工作 */
    if (window.Pet3DFailed) window.Pet3DFailed();
    return;
  }

  /* ----------------------------------------------------------
     贴图生成
     ---------------------------------------------------------- */
  function canvas2d(w, h) {
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    return c;
  }

  function tex(canvas) {
    var t = new THREE.CanvasTexture(canvas);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  }

  /* 虎斑绒毛：底色 + 柔和条纹 + 细绒毛噪点 */
  function furTexture(base, stripe, opts) {
    opts = opts || {};
    var S = 512;
    var c = canvas2d(S, S), x = c.getContext("2d");
    x.fillStyle = base;
    x.fillRect(0, 0, S, S);

    /* 腹部/下巴方向的浅色渐变 */
    if (opts.lightBottom) {
      var g = x.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, "rgba(255,248,238,0)");
      g.addColorStop(0.55, "rgba(255,248,238,0.10)");
      g.addColorStop(1, "rgba(255,248,238,0.55)");
      x.fillStyle = g;
      x.fillRect(0, 0, S, S);
    }

    /* 条纹 */
    x.strokeStyle = stripe;
    x.lineCap = "round";
    x.globalAlpha = opts.stripeAlpha == null ? 0.55 : opts.stripeAlpha;
    var rows = opts.rows || 7;
    for (var i = 0; i < rows; i++) {
      var yy = (i + 0.5) * (S / rows);
      var lw = (opts.bandWith || 16) * (0.75 + Math.random() * 0.5);
      x.lineWidth = lw;
      x.beginPath();
      var seg = 3 + Math.floor(Math.random() * 3);
      for (var k = 0; k <= seg; k++) {
        var px = (k / seg) * S;
        var py = yy + Math.sin((k / seg) * Math.PI * 2 + i) * (S / rows) * 0.22;
        k === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
      }
      x.stroke();
    }

    /* 额头竖纹（头顶用） */
    if (opts.forehead) {
      x.globalAlpha = 0.6;
      for (var f = 0; f < 3; f++) {
        x.lineWidth = 22;
        x.beginPath();
        var fx = S * (0.38 + f * 0.12);
        x.moveTo(fx, S * 0.06);
        x.quadraticCurveTo(fx + (f - 1) * 14, S * 0.28, fx, S * 0.46);
        x.stroke();
      }
    }

    /* 绒毛噪点 */
    x.globalAlpha = 0.06;
    for (var n = 0; n < 2600; n++) {
      x.strokeStyle = Math.random() > 0.5 ? "#ffffff" : "#6f6152";
      x.lineWidth = 1;
      var nx = Math.random() * S, ny = Math.random() * S;
      x.beginPath(); x.moveTo(nx, ny); x.lineTo(nx + 1.5, ny + 4); x.stroke();
    }
    x.globalAlpha = 1;
    return tex(c);
  }

  /* 眼睛：绿色虹膜径向渐变 */
  function eyeTexture() {
    var S = 256, c = canvas2d(S, S), x = c.getContext("2d");
    var g = x.createRadialGradient(S * 0.42, S * 0.34, 4, S / 2, S / 2, S * 0.55);
    g.addColorStop(0, "#d6f7ea");
    g.addColorStop(0.35, "#7fd8b6");
    g.addColorStop(0.7, "#38a37c");
    g.addColorStop(1, "#14503c");
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    /* 虹膜放射纹 */
    x.globalAlpha = 0.22; x.strokeStyle = "#0e3d2c"; x.lineWidth = 2;
    for (var i = 0; i < 60; i++) {
      var a = (i / 60) * Math.PI * 2;
      x.beginPath();
      x.moveTo(S / 2 + Math.cos(a) * 30, S / 2 + Math.sin(a) * 30);
      x.lineTo(S / 2 + Math.cos(a) * 118, S / 2 + Math.sin(a) * 118);
      x.stroke();
    }
    x.globalAlpha = 1;
    return tex(c);
  }

  /* 地面柔和阴影 */
  function shadowTexture() {
    var S = 256, c = canvas2d(S, S), x = c.getContext("2d");
    var g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, "rgba(40,32,26,0.42)");
    g.addColorStop(0.6, "rgba(40,32,26,0.16)");
    g.addColorStop(1, "rgba(40,32,26,0)");
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return tex(c);
  }

  /* 卡通分层着色 */
  function gradientMap(steps) {
    var d = new Uint8Array(steps);
    for (var i = 0; i < steps; i++) d[i] = Math.round((i / (steps - 1)) * 200 + 40);
    var t = new THREE.DataTexture(d, steps, 1, THREE.RedFormat);
    t.minFilter = t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  }

  /* ----------------------------------------------------------
     建模
     ---------------------------------------------------------- */
  function buildCat(T) {
    var gmap = gradientMap(4);
    var fur = furTexture("#b6a596", "#8b7a6b", { lightBottom: true, rows: 6, bandWith: 20 });
    var furHead = furTexture("#c0b0a1", "#8b7a6b", { forehead: true, rows: 3, bandWith: 18, stripeAlpha: 0.45 });
    var furTail = furTexture("#a89788", "#7d6d5f", { rows: 8, bandWith: 26 });
    var cream = furTexture("#fbf3e8", "#e6d7c4", { rows: 3, bandWith: 26, stripeAlpha: 0.22 });
    var eye = eyeTexture();

    function toon(map, color) {
      return new T.MeshToonMaterial({ map: map || null, color: color || 0xffffff, gradientMap: gmap });
    }
    function flat(color, rough) {
      return new T.MeshStandardMaterial({
        color: color, roughness: rough == null ? 0.85 : rough, metalness: 0, flatShading: false
      });
    }

    var root = new T.Group();

    /* ---- 身体 ---- */
    var body = new T.Mesh(new T.SphereGeometry(0.62, 40, 32), toon(fur));
    body.scale.set(1, 1.18, 0.92);
    body.position.y = 0.62;
    body.name = "body";

    var belly = new T.Mesh(new T.SphereGeometry(0.44, 36, 28), toon(cream));
    belly.scale.set(1, 1.24, 0.62);
    belly.position.set(0, 0.6, 0.4);
    belly.name = "belly";

    /* 后腿脚掌 */
    var pawGeo = new T.SphereGeometry(0.17, 24, 18);
    var pawMat = toon(cream);
    var pawL = new T.Mesh(pawGeo, pawMat); pawL.scale.set(1, 0.62, 1.25); pawL.position.set(-0.3, 0.06, 0.24);
    var pawR = new T.Mesh(pawGeo, pawMat); pawR.scale.set(1, 0.62, 1.25); pawR.position.set(0.3, 0.06, 0.24);

    /* 前肢（可摆动） */
    function arm(side) {
      var g = new T.Group();
      g.position.set(0.34 * side, 0.86, 0.16);
      var upper = new T.Mesh(new T.CapsuleGeometry(0.115, 0.26, 6, 16), toon(fur));
      upper.position.y = -0.16;
      var hand = new T.Mesh(new T.SphereGeometry(0.13, 20, 16), toon(cream));
      hand.scale.set(1, 0.82, 1.1); hand.position.y = -0.36;
      g.add(upper); g.add(hand);
      g.name = side < 0 ? "armL" : "armR";
      return g;
    }
    var armL = arm(-1), armR = arm(1);

    /* ---- 头 ---- */
    var head = new T.Group();
    head.position.set(0, 1.52, 0.04);
    head.name = "head";

    var skull = new T.Mesh(new T.SphereGeometry(0.52, 44, 34), toon(furHead));
    skull.scale.set(1.12, 1, 0.98);
    skull.name = "skull";

    /* 双颊 */
    var cheekGeo = new T.SphereGeometry(0.21, 26, 20);
    var cheekMat = toon(cream);
    var cheekL = new T.Mesh(cheekGeo, cheekMat); cheekL.scale.set(1.05, 0.86, 0.8); cheekL.position.set(-0.27, -0.14, 0.34);
    var cheekR = new T.Mesh(cheekGeo, cheekMat); cheekR.scale.set(1.05, 0.86, 0.8); cheekR.position.set(0.27, -0.14, 0.34);

    /* 口鼻 */
    var muzzle = new T.Mesh(new T.SphereGeometry(0.19, 28, 22), toon(cream));
    muzzle.scale.set(1.35, 0.85, 0.9); muzzle.position.set(0, -0.16, 0.42);

    /* 鼻子 */
    var nose = new T.Mesh(new T.SphereGeometry(0.062, 20, 16), flat(0xe08a7c, 0.55));
    nose.scale.set(1.35, 0.9, 0.8); nose.position.set(0, -0.05, 0.55);

    /* 嘴：两条弧线用 TorusGeometry 的片段 */
    function mouthArc(side) {
      var m = new T.Mesh(new T.TorusGeometry(0.085, 0.014, 8, 20, Math.PI * 0.85), flat(0x7d6a5c, 0.7));
      m.position.set(0.075 * side, -0.15, 0.52);
      m.rotation.z = side > 0 ? Math.PI * 0.15 : -Math.PI * 0.15;
      m.rotation.y = Math.PI / 2;
      m.name = "mouth";
      return m;
    }
    var mouthL = mouthArc(-1), mouthR = mouthArc(1);

    /* 耳朵 */
    function ear(side) {
      var g = new T.Group();
      g.position.set(0.3 * side, 0.4, -0.02);
      var outer = new T.Mesh(new T.ConeGeometry(0.2, 0.42, 4, 1), toon(fur));
      outer.rotation.y = Math.PI / 4;
      outer.scale.set(1, 1, 0.55);
      outer.position.y = 0.16;
      var inner = new T.Mesh(new T.ConeGeometry(0.12, 0.28, 4, 1), flat(0xe8a9a2, 0.7));
      inner.rotation.y = Math.PI / 4;
      inner.scale.set(1, 1, 0.3);
      inner.position.set(0, 0.12, 0.08);
      g.add(outer); g.add(inner);
      g.rotation.z = -0.3 * side;
      g.name = side < 0 ? "earL" : "earR";
      return g;
    }
    var earL = ear(-1), earR = ear(1);

    /* 眼睛 */
    function eyeUnit(side) {
      var g = new T.Group();
      g.position.set(0.215 * side, 0.04, 0.36);
      g.name = side < 0 ? "eyeL" : "eyeR";

      var ball = new T.Mesh(new T.SphereGeometry(0.155, 32, 24), new T.MeshToonMaterial({
        map: eye, gradientMap: gmap, emissive: 0x0d2b20, emissiveIntensity: 0.15
      }));
      ball.scale.set(1, 1.12, 0.7);

      var pupil = new T.Mesh(new T.SphereGeometry(0.075, 20, 16), flat(0x14100e, 0.35));
      pupil.scale.set(0.72, 1.15, 0.5); pupil.position.set(0, 0, 0.11); pupil.name = "pupil";

      var glint = new T.Mesh(new T.SphereGeometry(0.045, 16, 12), new T.MeshBasicMaterial({ color: 0xffffff }));
      glint.position.set(-0.05, 0.06, 0.13);
      var glint2 = new T.Mesh(new T.SphereGeometry(0.02, 12, 10), new T.MeshBasicMaterial({ color: 0xffffff }));
      glint2.position.set(0.045, -0.05, 0.13);

      /* 上眼皮：一个略大的半球，靠 rotation.x 闭合 */
      var lid = new T.Mesh(new T.SphereGeometry(0.163, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.55), toon(furHead));
      lid.scale.set(1, 1.12, 0.72); lid.rotation.x = -0.9; lid.name = "lid";

      g.add(ball); g.add(pupil); g.add(glint); g.add(glint2); g.add(lid);
      return g;
    }
    var eyeL = eyeUnit(-1), eyeR = eyeUnit(1);

    /* 胡须 */
    var whiskers = new T.Group();
    whiskers.name = "whiskers";
    var wMat = new T.MeshBasicMaterial({ color: 0xfdf8f1, transparent: true, opacity: 0.85 });
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 3; i++) {
        var len = 0.62 - i * 0.04;
        var w = new T.Mesh(new T.CylinderGeometry(0.006, 0.002, len, 5), wMat);
        w.position.set(s * (0.3 + len / 2), -0.1 + i * 0.055, 0.34);
        w.rotation.z = Math.PI / 2 + s * (0.12 - i * 0.13);
        w.rotation.y = s * 0.22;
        whiskers.add(w);
      }
    }

    head.add(skull, cheekL, cheekR, muzzle, nose, mouthL, mouthR, earL, earR, eyeL, eyeR, whiskers);

    /* ---- 尾巴：分段骨骼 ---- */
    var tail = new T.Group();
    tail.position.set(0, 0.34, -0.5);
    tail.name = "tail";
    var segs = [];
    var parent = tail;
    for (var t = 0; t < 6; t++) {
      var seg = new T.Group();
      var r = 0.115 - t * 0.012;
      var m = new T.Mesh(new T.SphereGeometry(r, 20, 16), toon(furTail));
      m.scale.set(1, 1, 1.5);
      m.position.z = -0.14;
      seg.add(m);
      seg.position.set(0, t === 0 ? 0 : 0, t === 0 ? 0 : -0.2);
      if (t === 0) seg.position.set(0, 0, 0);
      parent.add(seg);
      parent = seg;
      segs.push(seg);
    }
    segs[segs.length - 1].children[0].material = toon(cream); /* 尾尖偏浅 */

    root.add(body, belly, pawL, pawR, armL, armR, head, tail);
    root.name = "catRoot";

    return {
      root: root,
      parts: {
        body: body, belly: belly, head: head, skull: skull,
        earL: earL, earR: earR, eyeL: eyeL, eyeR: eyeR,
        lidL: eyeL.getObjectByName("lid"), lidR: eyeR.getObjectByName("lid"),
        pupilL: eyeL.getObjectByName("pupil"), pupilR: eyeR.getObjectByName("pupil"),
        armL: armL, armR: armR, tail: tail, segs: segs,
        mouthL: mouthL, mouthR: mouthR, whiskers: whiskers,
        cheekL: cheekL, cheekR: cheekR
      }
    };
  }

  /* ----------------------------------------------------------
     场景
     ---------------------------------------------------------- */
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 1.5, 6.2);

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: host, antialias: true, alpha: true });
  } catch (e) {
    if (window.Pet3DFailed) window.Pet3DFailed();
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;

  var built = buildCat(THREE);
  var cat = built.root;
  var parts = built.parts;
  scene.add(cat);

  /* 地面阴影片 */
  var shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;
  scene.add(shadow);

  /* 灯光：主光 + 天光 + 侧后轮廓光 */
  var hemi = new THREE.HemisphereLight(0xfff4e6, 0xd9cfc2, 0.85);
  scene.add(hemi);
  var key = new THREE.DirectionalLight(0xfff2df, 1.15);
  key.position.set(2.4, 4.2, 3.4);
  scene.add(key);
  var rim = new THREE.DirectionalLight(0xffd9b8, 0.55);
  rim.position.set(-2.6, 2.4, -3);
  scene.add(rim);
  var fill = new THREE.DirectionalLight(0xe8f0ff, 0.3);
  fill.position.set(-1.5, 0.8, 3);
  scene.add(fill);

  /* ----------------------------------------------------------
     动画状态
     ---------------------------------------------------------- */
  var anim = {
    name: "idle", t: 0, until: 0,
    yaw: 0, pitch: 0, yawTarget: 0, pitchTarget: 0,
    blinkAt: 1.6, blink: 0,
    hopT: 0, shakeT: 0, chewT: 0, rubT: 0,
    walkX: 0, walkDir: 1, walking: false, walkUntil: 0
  };

  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setAnim(name, dur) {
    anim.name = name;
    anim.until = dur ? performance.now() + dur : 0;
    if (name === "hop") anim.hopT = 0;
    if (name === "angry") anim.shakeT = 0;
    if (name === "eat") anim.chewT = 0;
    if (name === "pet") anim.rubT = 0;
  }

  /* ----------------------------------------------------------
     尺寸
     ---------------------------------------------------------- */
  var sceneEl = document.getElementById("petScene");
  function resize() {
    var w = sceneEl.clientWidth, h = sceneEl.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  /* ----------------------------------------------------------
     交互：拖拽转视角 + 点击部位
     ---------------------------------------------------------- */
  var drag = { on: false, x: 0, y: 0, moved: 0 };
  host.style.touchAction = "none";

  host.addEventListener("pointerdown", function (e) {
    drag.on = true; drag.x = e.clientX; drag.y = e.clientY; drag.moved = 0;
    host.setPointerCapture && host.setPointerCapture(e.pointerId);
  });
  host.addEventListener("pointermove", function (e) {
    if (!drag.on) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    anim.yawTarget = Math.max(-1.1, Math.min(1.1, anim.yawTarget + dx * 0.007));
    anim.pitchTarget = Math.max(-0.25, Math.min(0.45, anim.pitchTarget - dy * 0.005));
  });
  function endDrag(e) {
    if (!drag.on) return;
    drag.on = false;
    if (drag.moved < 8) pick(e);           /* 视作点击 */
    anim.yawTarget = 0; anim.pitchTarget = 0; /* 松手回弹 */
  }
  host.addEventListener("pointerup", endDrag);
  host.addEventListener("pointercancel", function () { drag.on = false; });

  var ray = new THREE.Raycaster();
  var ptr = new THREE.Vector2();
  function pick(e) {
    var r = host.getBoundingClientRect();
    ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    ptr.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    var hits = ray.intersectObjects([parts.head, parts.body, parts.belly, parts.tail], true);
    if (!hits.length) return;
    var o = hits[0].object;
    function inGroup(g) { var p = o; while (p) { if (p === g) return true; p = p.parent; } return false; }
    if (inGroup(parts.tail)) api.act("tail");
    else if (inGroup(parts.head)) api.act("pet");
    else if (inGroup(parts.belly)) api.act("belly");
    else api.act("pet");
  }

  /* 悬停时轻微注视 */
  host.addEventListener("pointermove", function (e) {
    if (drag.on || document.hidden) return;
    var r = host.getBoundingClientRect();
    var nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    var ny = -((e.clientY - r.top) / r.height) * 2 + 1;
    parts.pupilL.position.x = nx * 0.045;
    parts.pupilR.position.x = nx * 0.045;
    parts.pupilL.position.y = ny * 0.03;
    parts.pupilR.position.y = ny * 0.03;
  });

  /* ----------------------------------------------------------
     每帧
     ---------------------------------------------------------- */
  var clock = new THREE.Clock();
  var tmp = new THREE.Vector3();

  function lerp(a, b, k) { return a + (b - a) * k; }

  function frame() {
    if (document.hidden) { raf = requestAnimationFrame(frame); return; }
    var dt = Math.min(clock.getDelta(), 0.05);
    anim.t += dt;
    var t = anim.t;
    var s = api.state();
    var mood = api.mood();

    if (anim.until && performance.now() > anim.until) { anim.name = "idle"; anim.until = 0; }

    /* 视角回弹 */
    anim.yaw = lerp(anim.yaw, anim.yawTarget, 1 - Math.pow(0.001, dt));
    anim.pitch = lerp(anim.pitch, anim.pitchTarget, 1 - Math.pow(0.001, dt));
    cat.rotation.y = anim.yaw;
    cat.rotation.x = anim.pitch * 0.5;

    /* 基础呼吸 */
    var breathe = REDUCED ? 0 : Math.sin(t * 1.9) * 0.018;
    var bob = REDUCED ? 0 : Math.sin(t * 1.9) * 0.012;

    parts.head.rotation.z = Math.sin(t * 0.9) * 0.02;
    parts.head.position.y = 1.52 + bob;

    /* 尾巴：分段波浪 */
    var tailSpeed = anim.name === "angry" ? 9 : (mood === "happy" ? 5.2 : 2.4);
    var tailAmp = anim.name === "angry" ? 0.42 : (mood === "happy" ? 0.3 : 0.16);
    var tailLift = mood === "sad" || mood === "hungry" ? -0.5 : (mood === "happy" ? 0.5 : 0.15);
    for (var i = 0; i < parts.segs.length; i++) {
      var seg = parts.segs[i];
      var ph = t * tailSpeed - i * 0.55;
      seg.rotation.y = Math.sin(ph) * tailAmp * (0.4 + i * 0.16);
      seg.rotation.x = tailLift * 0.28 + Math.cos(ph) * tailAmp * 0.22;
    }

    /* 眨眼 */
    anim.blinkAt -= dt;
    if (anim.blinkAt <= 0) { anim.blink = 0.16; anim.blinkAt = 2.2 + Math.random() * 3.4; }
    var lid = 0;
    if (anim.blink > 0) { lid = Math.sin((0.16 - anim.blink) / 0.16 * Math.PI); anim.blink -= dt; }
    if (s.asleep) lid = 1;
    if (mood === "happy" && anim.name === "pet") lid = Math.max(lid, 0.75);
    parts.lidL.rotation.x = -0.9 + lid * 0.86;
    parts.lidR.rotation.x = -0.9 + lid * 0.86;

    /* 耳朵：心情驱动 */
    var earDroop = (mood === "sad" || mood === "hungry" || mood === "dirty") ? 0.5 : 0;
    var earFlat = anim.name === "angry" ? 0.9 : 0;
    var tw = Math.sin(t * 1.3) * 0.05;
    parts.earL.rotation.z = -0.3 + (earDroop + earFlat) * 0.7 + tw;
    parts.earR.rotation.z = 0.3 - (earDroop + earFlat) * 0.7 - tw;
    parts.earL.rotation.x = (earDroop + earFlat) * 0.4;
    parts.earR.rotation.x = (earDroop + earFlat) * 0.4;

    /* 嘴：生气下撇 */
    var mouthY = anim.name === "angry" || mood === "sad" || mood === "hungry" ? -0.19 : -0.15;
    parts.mouthL.rotation.z = (anim.name === "angry" || mood === "sad" ? -0.5 : 0.15) * -1;
    parts.mouthR.rotation.z = (anim.name === "angry" || mood === "sad" ? 0.5 : -0.15);
    parts.mouthL.position.y = mouthY; parts.mouthR.position.y = mouthY;

    /* 腮红（被摸时显形：靠脸颊缩放模拟） */
    var blush = anim.name === "pet" ? 1.1 : 1;
    parts.cheekL.scale.set(1.05 * blush, 0.86 * blush, 0.8);
    parts.cheekR.scale.set(1.05 * blush, 0.86 * blush, 0.8);

    /* 前肢 */
    var armSwing = 0;
    if (anim.name === "eat") { anim.chewT += dt; armSwing = Math.sin(anim.chewT * 16) * 0.22; }
    if (anim.name === "pet") { anim.rubT += dt; armSwing = 0.5 + Math.sin(anim.rubT * 8) * 0.12; }
    parts.armL.rotation.x = -armSwing;
    parts.armR.rotation.x = -armSwing * 0.7;

    /* 动作位移 */
    var y = 0, sx = 1, sy = 1;
    if (anim.name === "hop") {
      anim.hopT += dt;
      var k = anim.hopT / 0.72;
      if (k >= 1) { setAnim("idle"); }
      else {
        y = Math.abs(Math.sin(k * Math.PI)) * 0.42 * (1 - k * 0.3);
        sy = 1 + Math.sin(k * Math.PI * 2) * 0.06;
        sx = 1 - Math.sin(k * Math.PI * 2) * 0.05;
      }
    } else if (anim.name === "angry") {
      anim.shakeT += dt;
      if (anim.shakeT > 0.55) setAnim("idle");
      cat.position.x = Math.sin(anim.shakeT * 60) * 0.035;
    } else if (anim.name === "eat") {
      y = Math.abs(Math.sin((anim.chewT || 0) * 8)) * 0.03;
    } else if (anim.name === "pet") {
      cat.position.x = Math.sin((anim.rubT || 0) * 6) * 0.05;
    } else {
      cat.position.x = lerp(cat.position.x, 0, 1 - Math.pow(0.002, dt));
    }

    if (s.asleep) {
      y = Math.sin(t * 1.1) * 0.02 - 0.06;
      sy = 0.96; sx = 1.03;
      parts.head.rotation.x = 0.22;
    } else {
      parts.head.rotation.x = lerp(parts.head.rotation.x, mood === "sad" ? 0.14 : 0, 1 - Math.pow(0.005, dt));
    }

    cat.position.y = y + breathe * 0.5;
    cat.scale.set(sx * (1 + breathe), sy * (1 + breathe), 1);

    /* 偶尔自己走动 */
    if (!anim.walking && t > anim.walkUntil && mood !== "sad" && !s.asleep && Math.random() < dt * 0.06) {
      anim.walking = true; anim.walkUntil = t + 2 + Math.random() * 2;
      anim.walkDir = Math.random() > 0.5 ? 1 : -1;
    }
    if (anim.walking) {
      if (t > anim.walkUntil) { anim.walking = false; }
      anim.walkX += anim.walkDir * dt * 0.35;
      if (Math.abs(anim.walkX) > 0.7) anim.walkDir *= -1;
      cat.position.x = anim.walkX;
      cat.rotation.y = anim.yaw + anim.walkDir * 0.25;
      parts.armL.rotation.x = -Math.sin(t * 12) * 0.4;
      parts.armR.rotation.x = -Math.sin(t * 12 + Math.PI) * 0.4;
      y = Math.abs(Math.sin(t * 12)) * 0.04;
      cat.position.y = y;
    } else {
      anim.walkX = lerp(anim.walkX, 0, 1 - Math.pow(0.05, dt));
    }

    /* 阴影随高度收缩 */
    var sh = 1 - Math.min(y, 0.5) * 0.7;
    shadow.scale.set(sh, sh, 1);
    shadow.material.opacity = 0.9 * sh;

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }

  var raf = requestAnimationFrame(frame);

  /* ----------------------------------------------------------
     与 pet.js 联动
     ---------------------------------------------------------- */
  var MAP = {
    feed: ["eat", 1500],
    play: ["hop", 760],
    groom: ["pet", 1800],
    pet: ["pet", 1800],
    belly: null,      /* 由 pet.js 再派发一次具体动作 */
    tail: ["angry", 560],
    angry: ["angry", 560],
    hop: ["hop", 760],
    levelup: ["hop", 1200]
  };

  window.addEventListener("pet:act", function (e) {
    var kind = e.detail && e.detail.kind;
    var m = MAP[kind];
    if (m) setAnim(m[0], m[1]);
    else if (kind === "belly") setAnim(e.detail.lucky ? "hop" : "angry", e.detail.lucky ? 760 : 560);
    if (kind === "sleep") setAnim("idle");
  });

  /* 3D 就绪：隐藏 2D SVG，显示 canvas */
  document.body.classList.add("pet-3d");
  if (window.Pet3DReady) window.Pet3DReady();

  /* 暴露给控制台调试 / 单测 */
  window.Pet3D = {
    scene: scene, camera: camera, renderer: renderer, parts: parts,
    setAnim: setAnim, resize: resize, build: buildCat
  };
})();
