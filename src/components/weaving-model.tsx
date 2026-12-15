import { useEffect, useRef, useState } from "react";

export const weaveSteps = [
  {
    num: "01",
    title: "Eigenhaar",
    text: "Das eigene Haar liegt offen. Vorne bleibt ein Rand frei, die spätere natürliche Kante.",
  },
  {
    num: "02",
    title: "Cornrow",
    text: "Dahinter wird das Haar eng an der Kopfhaut geflochten. Diese Basis trägt das Gewicht.",
  },
  {
    num: "03",
    title: "Tresse",
    text: "Die Tresse wird an den Zopf gelegt. Das neue Haar steht noch ab, es ist nicht vernäht.",
  },
  {
    num: "04",
    title: "Einnähen",
    text: "Ein Faden zieht die Tresse in den Zopf. Gezeigt wird Nähen, nicht Kleben.",
  },
  {
    num: "05",
    title: "Fall",
    text: "Das Deckhaar legt sich über die Naht. Die Befestigung verschwindet unter dem Fall.",
  },
  {
    num: "06",
    title: "Übergang",
    text: "Vorne bleibt das Eigenhaar sichtbar. So wirkt die Kante weich, nicht angesetzt.",
  },
] as const;

type ThreeNS = any;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function WeavingModel() {
  const host = useRef<HTMLDivElement>(null);
  const stepRef = useRef(0);
  const reduceRef = useRef(false);
  const [step, setStep] = useState(0);
  const [play, setPlay] = useState(false);
  const [failed, setFailed] = useState(false);
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      reduceRef.current = mq.matches;
      setQuiet(mq.matches);
      if (mq.matches) setPlay(false);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => {
      setStep((n) => (n + 1) % weaveSteps.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [play]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let dead = false;
    let stop = () => {};

    void (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      if (dead) return;
      try {
        stop = mount(THREE, OrbitControls, RoomEnvironment, el, stepRef, reduceRef);
      } catch {
        if (!dead) setFailed(true);
      }
    })().catch(() => {
      if (!dead) setFailed(true);
    });

    return () => {
      dead = true;
      stop();
    };
  }, []);

  function go(next: number) {
    setPlay(false);
    setStep(next);
  }

  const current = weaveSteps[step];

  return (
    <section className="weave" aria-label="Weaving-Modell">
      <div className="weave-stage" data-fail={failed ? "1" : undefined}>
        <div ref={host} className="weave-view" />
        {failed && (
          <p className="weave-fallback">
            Die 3D-Ansicht ist auf diesem Gerät nicht verfügbar. Die sechs Schritte bleiben lesbar.
          </p>
        )}
        <p className="weave-tag">
          <span className="kicker">{current.num}</span>
          <strong>{current.title}</strong>
        </p>
        <p className="weave-hint">Ziehen zum Drehen</p>
      </div>
      <div className="weave-panel">
        <p className="kicker">Modell 003 · Atelierstudie</p>
        <p className="weave-copy">{current.text}</p>
        <ol className="weave-steps">
          {weaveSteps.map((item, index) => (
            <li key={item.num}>
              <button
                type="button"
                aria-current={index === step ? "step" : undefined}
                onClick={() => go(index)}
              >
                <span className="kicker">{item.num}</span>
                <span className="weave-name">{item.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="weave-nav">
          <button type="button" onClick={() => go(Math.max(0, step - 1))} disabled={step === 0}>
            Zurück
          </button>
          <button
            type="button"
            onClick={() => go(Math.min(weaveSteps.length - 1, step + 1))}
            disabled={step === weaveSteps.length - 1}
          >
            Weiter
          </button>
          <button type="button" onClick={() => go(0)}>
            Aufbau
          </button>
          <button type="button" onClick={() => go(weaveSteps.length - 1)}>
            Ergebnis
          </button>
          <button
            type="button"
            aria-pressed={play}
            onClick={() => setPlay((v) => !v)}
            disabled={quiet}
          >
            {play ? "Pause" : "Ablauf"}
          </button>
        </div>
        <p className="weave-note">
          Stilisiertes Modell, keine Aufnahme aus dem Atelier. Connys eigene Erklärung folgt.
        </p>
      </div>
    </section>
  );
}

function mount(
  THREE: ThreeNS,
  OrbitControls: new (camera: ThreeNS, el: HTMLElement) => {
    enablePan: boolean;
    enableDamping: boolean;
    dampingFactor: number;
    minDistance: number;
    maxDistance: number;
    minPolarAngle: number;
    maxPolarAngle: number;
    autoRotate: boolean;
    target: { copy: (v: unknown) => void; lerp: (v: unknown, t: number) => void };
    update: () => void;
    dispose: () => void;
    addEventListener: (name: string, fn: () => void) => void;
  },
  RoomEnvironment: new () => unknown,
  el: HTMLDivElement,
  stepRef: { current: number },
  reduceRef: { current: boolean },
) {
  const rng = mulberry32(7);
  const disposables: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.domElement.setAttribute("aria-hidden", "true");
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 1.35;
  controls.maxDistance = 3.6;
  controls.minPolarAngle = 0.6;
  controls.maxPolarAngle = 1.72;
  controls.autoRotate = false;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.045).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.62;

  scene.add(new THREE.AmbientLight(0xf3ebe1, 0.18));
  const key = new THREE.DirectionalLight(0xfff4e6, 2.4);
  key.position.set(2.2, 3.1, 2.4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xe4c48a, 4.2);
  rim.position.set(-2.6, 1.6, -1.4);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xd9cbb8, 0.45);
  fill.position.set(-0.4, 0.4, 3.2);
  scene.add(fill);

  const ivory = keep(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f3ebe3"),
      roughness: 0.58,
      metalness: 0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.42,
      sheen: 0.85,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color("#f0dcc0"),
    }),
  );
  const plinthMat = keep(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#14110e"),
      roughness: 0.32,
      metalness: 0.55,
    }),
  );

  const headY = 0.16;
  const sx = 0.74;
  const sy = 0.9;
  const sz = 0.68;

  const onScalp = (phi: number, theta: number, lift: number) => {
    const st = Math.sin(theta);
    const dir = new THREE.Vector3(Math.sin(phi) * st, Math.cos(theta), Math.cos(phi) * st);
    const point = new THREE.Vector3(dir.x * sx, dir.y * sy + headY, dir.z * sz);
    const normal = new THREE.Vector3(dir.x / sx, dir.y / sy, dir.z / sz).normalize();
    point.addScaledVector(normal, lift);
    return { point, normal };
  };

  const cranium = new THREE.Mesh(keep(new THREE.SphereGeometry(1, 80, 64)), ivory);
  cranium.geometry.scale(sx, sy, sz);
  cranium.geometry.translate(0, headY, 0);
  const neck = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.19, 0.25, 0.52, 36)), ivory);
  neck.geometry.translate(0, headY - 0.92, -0.02);
  const shoulders = new THREE.Mesh(keep(new THREE.SphereGeometry(1, 36, 20)), ivory);
  shoulders.geometry.scale(1.12, 0.28, 0.46);
  shoulders.geometry.translate(0, headY - 1.22, 0);
  const plinth = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.78, 0.82, 0.05, 48)), plinthMat);
  plinth.position.y = headY - 1.5;
  scene.add(cranium, neck, shoulders, plinth);

  const shadow = document.createElement("canvas");
  shadow.width = 128;
  shadow.height = 128;
  const ctx = shadow.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
    g.addColorStop(0, "rgba(0,0,0,0.45)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const shadowMap = keep(new THREE.CanvasTexture(shadow));
  const shadowMesh = new THREE.Mesh(
    keep(new THREE.PlaneGeometry(2.4, 2.4)),
    keep(new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false })),
  );
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = headY - 1.53;
  scene.add(shadowMesh);

  const root = new THREE.Color("#2a1810");
  const mid = new THREE.Color("#8a5a34");
  const tip = new THREE.Color("#f0dcb4");

  const hairMat = () =>
    keep(
      new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        roughness: 0.42,
        metalness: 0.02,
        sheen: 1,
        sheenRoughness: 0.28,
        sheenColor: new THREE.Color("#f3e2c4"),
        side: THREE.DoubleSide,
        transparent: true,
      }),
    );

  function ribbon(points: any[], width: number, tint: number) {
    const curve = new THREE.CatmullRomCurve3(points);
    const n = 20;
    const frames = curve.computeFrenetFrames(n, false);
    const pos: number[] = [];
    const col: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    const c = new THREE.Color();
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const p = curve.getPoint(t);
      const twist = t * 0.55;
      const side = frames.normals[i]
        .clone()
        .multiplyScalar(Math.cos(twist))
        .add(frames.binormals[i].clone().multiplyScalar(Math.sin(twist)))
        .multiplyScalar(width * (1 - t * 0.42) * 0.5);
      pos.push(p.x - side.x, p.y - side.y, p.z - side.z, p.x + side.x, p.y + side.y, p.z + side.z);
      c.copy(root).lerp(mid, Math.min(1, t * 1.4)).lerp(tip, t * t);
      c.offsetHSL(0, 0, tint);
      col.push(c.r, c.g, c.b, c.r, c.g, c.b);
      uv.push(0, t, 1, t);
      if (i < n) {
        const k = i * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const geo = keep(new THREE.BufferGeometry());
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  function lockGeo(points: any[], radius: number, tint: number) {
    const curve = new THREE.CatmullRomCurve3(points);
    const geo = keep(new THREE.TubeGeometry(curve, 20, radius, 4, false));
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    const rootPt = points[0];
    const dist = (i: number) =>
      Math.hypot(pos.getX(i) - rootPt.x, pos.getY(i) - rootPt.y, pos.getZ(i) - rootPt.z);
    let max = 0.001;
    for (let i = 0; i < pos.count; i++) max = Math.max(max, dist(i));
    for (let i = 0; i < pos.count; i++) {
      const t = dist(i) / max;
      c.copy(root).lerp(mid, Math.min(1, t * 1.3)).lerp(tip, t * t);
      c.offsetHSL(0, 0, tint);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return geo;
  }

  function addStrands(
    mat: { opacity: number },
    count: number,
    build: (i: number, rand: () => number) => any[],
    radius: number,
  ) {
    const group = new THREE.Group();
    for (let i = 0; i < count; i++) {
      const geo = lockGeo(build(i, rng), radius * (0.72 + rng() * 0.55), (rng() - 0.5) * 0.05);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = 3;
      group.add(mesh);
    }
    scene.add(group);
    return group;
  }

  const looseMat = hairMat();
  const leaveMat = hairMat();
  const liftMat = hairMat();
  const drapeMat = hairMat();
  const babyMat = hairMat();

  const loose = addStrands(looseMat, 26, (i) => {
    const phi = 0.75 + (i / 25) * 1.35;
    const theta = 0.48 + (i % 6) * 0.07;
    const { point, normal } = onScalp(phi, theta, 0.02);
    const len = 0.95 + rng() * 0.55;
    const end = point
      .clone()
      .addScaledVector(normal, 0.08)
      .add(new THREE.Vector3(0.12, -len, rng() * 0.08));
    const mid = point.clone().addScaledVector(normal, 0.22).add(new THREE.Vector3(0.04, -len * 0.34, 0.02));
    return [point, mid, end];
  }, 0.011);

  const leave = addStrands(leaveMat, 14, (i) => {
    const phi = -0.35 + (i / 13) * 0.95;
    const theta = 1.08 + (i % 3) * 0.04;
    const { point, normal } = onScalp(phi, theta, 0.016);
    const len = 0.62 + rng() * 0.28;
    const end = point.clone().addScaledVector(normal, 0.04).add(new THREE.Vector3(0, -len, 0.18));
    const mid = point.clone().addScaledVector(normal, 0.12).add(new THREE.Vector3(0, -len * 0.3, 0.1));
    return [point, mid, end];
  }, 0.009);

  const tracks = [
    [1.02, 1.62],
    [1.26, 1.9],
    [1.5, 2.16],
  ].map(([a, b]) => {
    const pts: any[] = [];
    const norms: any[] = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const s = onScalp(a + (b - a) * t, 0.78 + t * 0.62, 0.058);
      pts.push(s.point);
      norms.push(s.normal);
    }
    return { pts, norms, curve: new THREE.CatmullRomCurve3(pts) };
  });

  const braidMat = keep(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#5a341f"),
      roughness: 0.38,
      metalness: 0.04,
      sheen: 1,
      sheenRoughness: 0.3,
      sheenColor: new THREE.Color("#e7d0a4"),
      transparent: true,
    }),
  );
  const braidDeep = keep(braidMat.clone());
  braidDeep.color = new THREE.Color("#4a2c1c");
  const braids = new THREE.Group();
  for (const track of tracks) {
    const frames = track.curve.computeFrenetFrames(72, false);
    for (let s = 0; s < 3; s++) {
      const strand: any[] = [];
      for (let i = 0; i <= 72; i++) {
        const ang = (i / 72) * Math.PI * 2 * 6.5 + (s * Math.PI * 2) / 3;
        const off = frames.normals[i]
          .clone()
          .multiplyScalar(Math.cos(ang) * 0.024)
          .add(frames.binormals[i].clone().multiplyScalar(Math.sin(ang) * 0.024));
        strand.push(track.curve.getPoint(i / 72).clone().add(off));
      }
      const geo = keep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strand), 70, 0.016, 5, false));
      const mesh = new THREE.Mesh(geo, s === 1 ? braidMat : braidDeep);
      mesh.renderOrder = 2;
      braids.add(mesh);
    }
  }
  scene.add(braids);

  const weftTrack = tracks[1];
  const weftPts = weftTrack.pts.map((p, i) => p.clone().addScaledVector(weftTrack.norms[i], 0.028));
  const weftMat = keep(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1a1410"),
      roughness: 0.45,
      metalness: 0.08,
      sheen: 0.6,
      sheenColor: new THREE.Color("#c4a574"),
      side: THREE.DoubleSide,
      transparent: true,
    }),
  );
  const edgeMat = keep(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e4c98a"),
      roughness: 0.25,
      metalness: 0.35,
      emissive: new THREE.Color("#6a5430"),
      emissiveIntensity: 0.25,
      side: THREE.DoubleSide,
      transparent: true,
    }),
  );
  const weft = new THREE.Group();
  weft.add(new THREE.Mesh(ribbon(weftPts, 0.1, 0), weftMat));
  const edgePts = weftPts.map((p, i) => p.clone().addScaledVector(weftTrack.norms[i], 0.012));
  weft.add(new THREE.Mesh(ribbon(edgePts, 0.012, 0), edgeMat));
  scene.add(weft);

  const lift = addStrands(liftMat, 11, (i) => {
    const t = 0.08 + (i / 10) * 0.84;
    const ni = Math.min(18, Math.round(t * 18));
    const p = weftTrack.curve.getPoint(t).clone().addScaledVector(weftTrack.norms[ni], 0.05);
    const n = weftTrack.norms[ni];
    const mid = p.clone().addScaledVector(n, 0.34);
    const end = p.clone().addScaledVector(n, 0.72);
    return [p, mid, end];
  }, 0.012);

  const drape = addStrands(drapeMat, 22, (i) => {
    const t = (i / 21) * 0.94;
    const ni = Math.min(18, Math.round(t * 18));
    const p = weftTrack.curve.getPoint(t).clone().addScaledVector(weftTrack.norms[ni], 0.04);
    const n = weftTrack.norms[ni];
    const len = 1.05 + (i % 5) * 0.1;
    const mid = p.clone().addScaledVector(n, 0.2).add(new THREE.Vector3(0.02, -0.28, 0));
    const end = p.clone().addScaledVector(n, 0.05).add(new THREE.Vector3(0.08, -len, 0.02));
    return [p, mid, end];
  }, 0.013);

  const baby = addStrands(babyMat, 8, (i) => {
    const phi = -0.2 + (i / 7) * 0.7;
    const { point, normal } = onScalp(phi, 1.28, 0.012);
    const end = point.clone().addScaledVector(normal, 0.04).add(new THREE.Vector3((i - 4) * 0.01, -0.16, 0.08));
    const mid = point.clone().addScaledVector(normal, 0.05).add(new THREE.Vector3(0, -0.05, 0.04));
    return [point, mid, end];
  }, 0.012);

  const stitchPts: any[] = [];
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    const p = weftTrack.curve.getPoint(t);
    const n = weftTrack.norms[Math.min(18, Math.round(t * 18))];
    const side = Math.sin(t * Math.PI * 9) * 0.055;
    const bin = new THREE.Vector3(0, 1, 0).cross(n).normalize();
    stitchPts.push(p.clone().addScaledVector(n, 0.02).addScaledVector(bin, side));
  }
  const stitchCurve = new THREE.CatmullRomCurve3(stitchPts);
  const stitchGeo = keep(new THREE.TubeGeometry(stitchCurve, 90, 0.0075, 5, false));
  const stitchMat = keep(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#f0e0bf"),
      roughness: 0.28,
      metalness: 0.4,
      emissive: new THREE.Color("#a68445"),
      emissiveIntensity: 0.35,
      transparent: true,
    }),
  );
  const stitch = new THREE.Mesh(stitchGeo, stitchMat);
  stitch.renderOrder = 4;
  scene.add(stitch);

  const needle = new THREE.Group();
  const needleMesh = new THREE.Mesh(
    keep(new THREE.CylinderGeometry(0.007, 0.0015, 0.2, 8)),
    keep(new THREE.MeshStandardMaterial({ color: 0xf6edd8, metalness: 0.8, roughness: 0.2 })),
  );
  needle.add(needleMesh);
  scene.add(needle);

  const hot = new THREE.Mesh(
    keep(new THREE.SphereGeometry(0.016, 16, 16)),
    keep(new THREE.MeshBasicMaterial({ color: 0xf0e0bf })),
  );
  const ring = new THREE.Mesh(
    keep(new THREE.RingGeometry(0.028, 0.036, 40)),
    keep(new THREE.MeshBasicMaterial({ color: 0xe7d3a1, transparent: true, side: THREE.DoubleSide })),
  );
  scene.add(hot, ring);

  const anchors = [
    onScalp(0.9, 0.7, 0.12).point,
    weftTrack.curve.getPoint(0.3),
    weftTrack.curve.getPoint(0.45).clone().addScaledVector(weftTrack.norms[8], 0.12),
    weftTrack.curve.getPoint(0.55),
    weftTrack.curve.getPoint(0.4).clone().add(new THREE.Vector3(0.12, -0.35, 0.05)),
    onScalp(0.15, 1.22, 0.08).point,
  ];

  const shots = [
    { pos: new THREE.Vector3(2.05, 0.38, 1.35), target: new THREE.Vector3(0.02, 0.12, 0.02) },
    { pos: new THREE.Vector3(2.25, 0.48, 0.15), target: new THREE.Vector3(0.08, 0.28, -0.04) },
    { pos: new THREE.Vector3(2.05, 0.55, 0.05), target: new THREE.Vector3(0.12, 0.3, -0.02) },
    { pos: new THREE.Vector3(1.85, 0.42, 0.22), target: new THREE.Vector3(0.14, 0.24, 0) },
    { pos: new THREE.Vector3(2.15, 0.22, 0.85), target: new THREE.Vector3(0.04, 0.08, 0.04) },
    { pos: new THREE.Vector3(2.35, 0.18, 1.2), target: new THREE.Vector3(0, 0.06, 0.08) },
  ];

  let follow = true;
  controls.addEventListener("start", () => {
    follow = false;
  });
  camera.position.copy(shots[0].pos);
  controls.target.copy(shots[0].target);

  let shown = 0;
  let frame = 0;
  const clock = new THREE.Clock();
  const camPos = new THREE.Vector3();
  const camTgt = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const tmp = new THREE.Vector3();

  const fade = (mat: { opacity: number; depthWrite: boolean }, value: number) => {
    mat.opacity = value;
    mat.depthWrite = value > 0.9;
  };
  const ramp = (x: number, a: number, b: number) => THREE.MathUtils.smoothstep(x, a, b);

  const resize = () => {
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  resize();

  const draw = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    const target = stepRef.current;
    if (reduceRef.current) shown = target;
    else shown += (target - shown) * (1 - Math.exp(-dt * 3.2));

    const s = shown;
    fade(looseMat, 1 - ramp(s, 0.2, 1.15));
    fade(leaveMat, 1);
    fade(braidMat, ramp(s, 0.4, 1.2) * (1 - ramp(s, 4.25, 5.05) * 0.94));
    fade(braidDeep, braidMat.opacity);
    fade(weftMat, ramp(s, 1.45, 2.2) * (1 - ramp(s, 4.45, 5.15)));
    fade(edgeMat, weftMat.opacity);
    fade(liftMat, ramp(s, 1.7, 2.35) * (1 - ramp(s, 3.45, 4.25)));
    fade(drapeMat, ramp(s, 3.4, 4.45));
    fade(babyMat, ramp(s, 4.35, 5.1));
    const stitchAmt = ramp(s, 2.25, 3.65);
    fade(stitchMat, ramp(s, 2.2, 2.7) * (1 - ramp(s, 4.15, 4.75)));
    const indexCount = stitchGeo.index?.count ?? 0;
    stitchGeo.setDrawRange(0, Math.floor(indexCount * stitchAmt));
    loose.visible = looseMat.opacity > 0.03;
    braids.visible = braidMat.opacity > 0.03;
    weft.visible = weftMat.opacity > 0.03;
    lift.visible = liftMat.opacity > 0.03;
    drape.visible = drapeMat.opacity > 0.03;
    baby.visible = babyMat.opacity > 0.03;
    stitch.visible = stitchMat.opacity > 0.03 && stitchAmt > 0.02;

    const nT = Math.min(0.98, Math.max(0.02, stitchAmt));
    needle.visible = stitch.visible && stitchAmt < 0.97;
    needle.position.copy(stitchCurve.getPoint(nT));
    tmp.copy(stitchCurve.getTangent(nT));
    needle.quaternion.setFromUnitVectors(up, tmp);

    const i0 = Math.max(0, Math.min(5, Math.floor(s)));
    const i1 = Math.min(5, i0 + 1);
    const f = s - i0;
    hot.position.lerpVectors(anchors[i0], anchors[i1], f);
    ring.position.copy(hot.position);
    ring.quaternion.copy(camera.quaternion);
    const pulse = reduceRef.current ? 1 : 1 + Math.sin(clock.elapsedTime * 3) * 0.12;
    ring.scale.setScalar(pulse);

    const fit = camera.aspect < 0.9 ? 1.16 : 1;
    if (follow) {
      camPos.lerpVectors(shots[i0].pos, shots[i1].pos, f).multiplyScalar(fit);
      camTgt.lerpVectors(shots[i0].target, shots[i1].target, f);
      camera.position.lerp(camPos, reduceRef.current ? 1 : 0.08);
      controls.target.lerp(camTgt, reduceRef.current ? 1 : 0.08);
    }
    controls.update();
    renderer.render(scene, camera);
    frame = requestAnimationFrame(draw);
  };
  draw();

  return () => {
    cancelAnimationFrame(frame);
    ro.disconnect();
    controls.dispose();
    pmrem.dispose();
    env.dispose();
    for (const item of disposables) item.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
