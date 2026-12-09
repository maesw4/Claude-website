// Hero: a connected business ecosystem in 3D. White tiles (CRM, AI agents, data…) float around an
// AutoFlow core; lilac paths carry small packets of data between them. Lazy-loaded, paused offscreen,
// a single still frame with reduced motion. The DOM fallback stays visible when WebGL isn't available.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const LOGO =
  'M300 1232C282 1080 296 850 420 662C560 470 760 385 965 385C1350 385 1642 710 1642 1090C1642 1250 1600 1380 1520 1490H1297C1340 1400 1362 1292 1362 1190C1362 912 1150 710 880 710C612 710 354 930 300 1232Z';

const NODES = [
  { label: 'CRM', kind: 'crm', pos: [-3.6, 1.55, 0.4] },
  { label: 'AI Agents', kind: 'ai', pos: [3.4, 1.85, -0.6] },
  { label: 'Customer Data', kind: 'data', pos: [-4.1, -0.75, -1.2] },
  { label: 'Automations', kind: 'auto', pos: [4.0, -0.45, 0.6] },
  { label: 'Integrations', kind: 'int', pos: [-1.5, -2.25, 1.3] },
  { label: 'Analytics', kind: 'chart', pos: [1.9, -2.1, -0.4] },
  { label: 'Business Software', kind: 'app', pos: [0.3, 2.75, -1.6] },
];
// Extra side links so it reads as a network, not a star.
const LINKS = [[0, 2], [1, 3], [3, 5], [4, 5], [0, 6], [6, 1]];

const LILAC = new THREE.Color('#d5c3f3');
const DEEP = new THREE.Color('#8b6fd1');

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function tileTexture(node, i) {
  const W = 512, H = 300;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.clearRect(0, 0, W, H);
  // index + label
  g.fillStyle = 'rgba(0,0,0,0.38)';
  g.font = '500 22px ui-monospace, "SF Mono", Menlo, monospace';
  g.fillText(String(i + 1).padStart(2, '0'), 34, 52);
  g.fillStyle = '#0b0b0c';
  g.font = `600 ${node.label.length > 12 ? 40 : 48}px "Inter Variable", Inter, system-ui, sans-serif`;
  g.fillText(node.label, 34, 112);
  // status dot
  g.fillStyle = '#8b6fd1';
  g.beginPath(); g.arc(W - 44, 44, 9, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(139,111,209,0.18)';
  g.beginPath(); g.arc(W - 44, 44, 18, 0, Math.PI * 2); g.fill();

  // tiny UI glyph per kind
  const X = 34, Y = 150, GW = W - 68, GH = 110;
  const soft = '#ece6f6', ink = '#0b0b0c', lil = '#b9a3e8';
  g.lineCap = 'round';
  switch (node.kind) {
    case 'crm': {
      const cw = (GW - 24) / 3;
      for (let k = 0; k < 3; k++) {
        const cx = X + k * (cw + 12);
        g.fillStyle = soft; rr(g, cx, Y, cw, GH, 10); g.fill();
        for (let j = 0; j < 3 - k; j++) {
          g.fillStyle = k === 1 && j === 0 ? lil : '#fff';
          rr(g, cx + 8, Y + 10 + j * 32, cw - 16, 24, 6); g.fill();
        }
      }
      break;
    }
    case 'ai': {
      g.fillStyle = soft; rr(g, X, Y, GW * 0.62, 40, 18); g.fill();
      g.fillStyle = ink; rr(g, X + GW * 0.3, Y + 54, GW * 0.7, 48, 18); g.fill();
      g.fillStyle = '#fff';
      for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(X + GW * 0.3 + 30 + k * 22, Y + 78, 5, 0, 7); g.fill(); }
      break;
    }
    case 'data': {
      for (let j = 0; j < 4; j++) {
        g.fillStyle = j === 0 ? soft : '#fff';
        g.strokeStyle = soft; g.lineWidth = 2;
        rr(g, X, Y + j * 28, GW, 24, 6); g.fill(); g.stroke();
        g.fillStyle = j === 0 ? 'rgba(0,0,0,.35)' : 'rgba(0,0,0,.6)';
        rr(g, X + 12, Y + j * 28 + 9, 90, 6, 3); g.fill();
        g.fillStyle = j === 2 ? lil : 'rgba(0,0,0,.18)';
        rr(g, X + 140, Y + j * 28 + 9, 140, 6, 3); g.fill();
      }
      break;
    }
    case 'auto': {
      const ys = Y + GH / 2;
      g.strokeStyle = lil; g.lineWidth = 4;
      g.beginPath(); g.moveTo(X + 30, ys); g.lineTo(X + GW - 30, ys); g.stroke();
      [0, 0.5, 1].forEach((t, k) => {
        const px = X + 30 + t * (GW - 60);
        g.fillStyle = k === 1 ? ink : '#fff';
        g.strokeStyle = k === 1 ? ink : lil; g.lineWidth = 4;
        rr(g, px - 34, ys - 26, 68, 52, 12); g.fill(); g.stroke();
      });
      break;
    }
    case 'int': {
      g.strokeStyle = lil; g.lineWidth = 4;
      const cx = X + GW / 2, cy = Y + GH / 2;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy]) => {
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * 150, cy + dy * 34); g.stroke();
        g.fillStyle = '#fff'; rr(g, cx + dx * 150 - 26, cy + dy * 34 - 16, 52, 32, 8); g.fill(); g.stroke();
      });
      g.fillStyle = ink; rr(g, cx - 30, cy - 22, 60, 44, 12); g.fill();
      break;
    }
    case 'chart': {
      const hs = [0.35, 0.5, 0.42, 0.66, 0.58, 0.8, 0.95];
      const bw = (GW - 6 * 10) / 7;
      hs.forEach((h, k) => {
        g.fillStyle = k === hs.length - 1 ? '#8b6fd1' : soft;
        rr(g, X + k * (bw + 10), Y + GH * (1 - h), bw, GH * h, 6); g.fill();
      });
      break;
    }
    default: {
      g.fillStyle = soft; rr(g, X, Y, GW, GH, 10); g.fill();
      g.fillStyle = '#fff'; rr(g, X + 10, Y + 10, 90, GH - 20, 6); g.fill();
      g.fillStyle = '#fff'; rr(g, X + 110, Y + 10, GW - 120, 34, 6); g.fill();
      g.fillStyle = lil; rr(g, X + 110, Y + 54, (GW - 120) * 0.55, 46, 6); g.fill();
      g.fillStyle = ink; rr(g, X + 110 + (GW - 120) * 0.55 + 10, Y + 54, (GW - 120) * 0.45 - 10, 46, 6); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function coreTexture() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const g = c.getContext('2d');
  g.save();
  g.translate(S / 2, S / 2 - 18);
  const k = 220 / 932;
  g.scale(k, k);
  g.translate(-968, -965);
  g.fillStyle = '#d5c3f3';
  g.beginPath(); g.arc(968, 965, 932, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fff';
  g.fill(new Path2D(LOGO));
  g.beginPath(); g.ellipse(885, 1218, 223, 240, 0, 0, Math.PI * 2); g.fill();
  g.restore();
  g.fillStyle = 'rgba(255,255,255,0.72)';
  g.font = '500 26px ui-monospace, "SF Mono", Menlo, monospace';
  g.textAlign = 'center';
  g.fillText('AUTOFLOW CORE', S / 2, S - 44);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(60,30,120,0.38)');
  gr.addColorStop(1, 'rgba(60,30,120,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export async function mountHero3D(host) {
  const canvas = document.createElement('canvas');
  canvas.className = 'hero3d__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return false;
  }
  if (document.fonts && document.fonts.ready) await document.fonts.ready;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 960px)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(small ? 42 : 34, 1, 0.1, 100);
  camera.position.set(0, 1.2, small ? 14.5 : 13.4);
  camera.lookAt(0, 0.1, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe4dbf7, 2.2));
  const key = new THREE.DirectionalLight(0xffffff, 1.8);
  key.position.set(-5, 8, 7);
  scene.add(key);
  const rim = new THREE.PointLight(LILAC, 40, 18, 1.6);
  rim.position.set(0, 0.5, 2.5);
  scene.add(rim);

  const world = new THREE.Group();
  scene.add(world);

  // Core
  const core = new THREE.Group();
  const coreBox = new THREE.Mesh(
    new RoundedBoxGeometry(2.3, 2.3, 0.5, 5, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.32, metalness: 0.25 }),
  );
  core.add(coreBox);
  const coreFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.0, 2.0),
    new THREE.MeshBasicMaterial({ map: coreTexture(), transparent: true, toneMapped: false }),
  );
  coreFace.position.z = 0.252;
  core.add(coreFace);
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(1.75, 1.8, 96),
    new THREE.MeshBasicMaterial({ color: LILAC, transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
  );
  halo.position.z = -0.4;
  core.add(halo);
  world.add(core);

  // Tiles
  const shadowTex = shadowTexture();
  const tileGeo = new RoundedBoxGeometry(2.25, 1.32, 0.16, 4, 0.1);
  const tileMats = [];
  const tiles = NODES.map((n, i) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.38, metalness: 0.02, emissive: DEEP, emissiveIntensity: 0 });
    tileMats.push(mat);
    const box = new THREE.Mesh(tileGeo, mat);
    box.userData.i = i;
    g.add(box);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(2.25 * 0.94, 1.32 * 0.94),
      new THREE.MeshBasicMaterial({ map: tileTexture(n, i), transparent: true, toneMapped: false }),
    );
    face.position.z = 0.082;
    g.add(face);
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 1.1),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 }),
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = -1.15;
    g.add(sh);
    g.position.set(...n.pos);
    g.userData = { base: new THREE.Vector3(...n.pos), phase: i * 0.9, lift: 0, box, shadow: sh };
    world.add(g);
    return g;
  });

  // Paths: core ↔ every tile, plus tile ↔ tile links. Each carries travelling packets.
  const pathMat = new THREE.MeshBasicMaterial({ color: 0xb9a3e8, transparent: true, opacity: 0.75 });
  const pathMatHot = new THREE.MeshBasicMaterial({ color: 0x8b6fd1, transparent: true, opacity: 1 });
  const curves = [];
  const pathMeshes = [];
  const mkCurve = (a, b, lift) => {
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.z += lift; mid.y += lift * 0.35;
    return new THREE.QuadraticBezierCurve3(a, mid, b);
  };
  NODES.forEach((n, i) => {
    const c = mkCurve(new THREE.Vector3(0, 0, 0), new THREE.Vector3(...n.pos), 1.2);
    curves.push({ c, nodes: [i] });
  });
  LINKS.forEach(([a, b]) => {
    const c = mkCurve(new THREE.Vector3(...NODES[a].pos), new THREE.Vector3(...NODES[b].pos), 0.9);
    curves.push({ c, nodes: [a, b] });
  });
  curves.forEach(({ c }, k) => {
    const m = new THREE.Mesh(new THREE.TubeGeometry(c, 48, k < NODES.length ? 0.018 : 0.012, 6, false), pathMat);
    world.add(m);
    pathMeshes.push(m);
  });

  // Packets
  const PER = small ? 2 : 3;
  const packetGeo = new THREE.SphereGeometry(0.06, 12, 12);
  const packetMat = new THREE.MeshBasicMaterial({ color: 0x7a5cc9 });
  const packets = new THREE.InstancedMesh(packetGeo, packetMat, curves.length * PER);
  const pData = [];
  curves.forEach((_, k) => {
    for (let j = 0; j < PER; j++) pData.push({ k, t: j / PER + Math.random() * 0.1, dir: (k + j) % 2 ? 1 : -1, speed: 0.12 + Math.random() * 0.08 });
  });
  world.add(packets);
  const dummy = new THREE.Object3D();

  // Sizing
  host.appendChild(canvas);
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the whole ring in frame on narrow hosts
    camera.position.z = (small ? 14.5 : 13.4) * Math.max(1, 1.2 / camera.aspect);
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(host);

  // Pointer parallax + hover
  const pointer = new THREE.Vector2(0, 0);
  const target = new THREE.Vector2(0, 0);
  const ray = new THREE.Raycaster();
  let hover = -1;
  const hits = tiles.map((t) => t.userData.box);
  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    target.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    if (e.pointerType === 'mouse') {
      ray.setFromCamera(target, camera);
      const hit = ray.intersectObjects(hits, false)[0];
      hover = hit ? hit.object.userData.i : -1;
      host.style.cursor = hover >= 0 ? 'pointer' : '';
    }
  });
  host.addEventListener('pointerleave', () => { target.set(0, 0); hover = -1; });

  // Scroll: the system tilts back and drifts up as the hero scrolls away
  let scrollK = 0;
  const onScroll = () => { scrollK = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.9))); };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Pulse: every few seconds one tile "sends" — its link lights and it lifts a little
  let pulse = 0, pulseAt = 0;

  const clock = new THREE.Clock();
  let running = false, raf = 0, visible = true;

  const frame = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    pointer.lerp(target, 0.06);
    world.rotation.y = pointer.x * 0.22 + Math.sin(t * 0.15) * 0.06;
    world.rotation.x = -pointer.y * 0.1 + scrollK * 0.35;
    world.position.y = scrollK * 1.2;

    if (t - pulseAt > 2.4) { pulseAt = t; pulse = (pulse + 3) % NODES.length; }
    const pulseK = Math.max(0, 1 - (t - pulseAt) / 1.6);

    tiles.forEach((g, i) => {
      const u = g.userData;
      const want = hover === i ? 1 : 0;
      u.lift += (want - u.lift) * 0.12;
      const bob = Math.sin(t * 0.7 + u.phase) * 0.08;
      g.position.set(u.base.x, u.base.y + bob + u.lift * 0.25, u.base.z + u.lift * 0.5);
      // tiles turn gently toward the viewer so labels stay readable
      g.rotation.y = -u.base.x * 0.06 - world.rotation.y * 0.55;
      g.rotation.x = u.base.y * -0.03;
      tileMats[i].emissiveIntensity = u.lift * 0.18 + (i === pulse ? pulseK * 0.14 : 0);
      u.shadow.material.opacity = 0.45 - bob * 0.8;
    });
    pathMeshes.forEach((m, k) => {
      const hot = curves[k].nodes.includes(hover) || (k === pulse && pulseK > 0.05);
      m.material = hot ? pathMatHot : pathMat;
    });
    core.rotation.y = Math.sin(t * 0.4) * 0.12 - world.rotation.y * 0.4;
    core.position.y = Math.sin(t * 0.6) * 0.06;
    halo.scale.setScalar(1 + Math.sin(t * 1.4) * 0.025);

    pData.forEach((p, n) => {
      const boost = curves[p.k].nodes.includes(hover) ? 2.2 : 1;
      p.t = (p.t + dt * p.speed * boost) % 1;
      const tt = p.dir > 0 ? p.t : 1 - p.t;
      curves[p.k].c.getPoint(tt, dummy.position);
      const s = Math.sin(tt * Math.PI);
      dummy.scale.setScalar(0.5 + s * 0.7);
      dummy.updateMatrix();
      packets.setMatrixAt(n, dummy.matrix);
    });
    packets.instanceMatrix.needsUpdate = true;

    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (running || reduced) return;
    running = true; clock.getDelta(); raf = requestAnimationFrame(frame);
  };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible && !document.hidden ? start() : stop();
  }, { threshold: 0.02 }).observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden || !visible ? stop() : start()));

  frame(); // first (and with reduced motion, only) frame
  if (reduced) addEventListener('resize', () => requestAnimationFrame(frame));
  host.classList.add('is-3d');
  return true;
}
