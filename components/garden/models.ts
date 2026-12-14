import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  gardenPots,
  gardenSands,
  gardenMaterials,
  gardenSizes,
  type GardenDocument,
  type GardenMaterial,
  type PlacedMaterial,
} from "@/lib/garden-designer";

export function seeded(seed = 7) {
  let n = seed;
  return () => {
    n = (n * 1664525 + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
function ceramicTexture(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 256, 256);
  const r = seeded(12);
  for (let i = 0; i < 15000; i++) {
    ctx.fillStyle = r() > 0.5 ? "rgba(255,255,255,.10)" : "rgba(48,39,27,.07)";
    ctx.fillRect(r() * 256, r() * 256, 0.7 + r() * 1.2, 0.7 + r() * 1.2);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);
  return map;
}
let mineralTexture: THREE.Texture | null = null;
let mineralReady: Promise<THREE.Texture> | null = null;
function loadMineralTexture() {
  if (!mineralReady)
    mineralReady = new THREE.TextureLoader()
      .loadAsync("/v3/designer/quartz-texture.webp")
      .then((texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
        texture.userData.shared = true;
        mineralTexture = texture;
        return texture;
      })
      .catch((error) => {
        mineralReady = null;
        throw error;
      });
  return mineralReady;
}
export async function prepareModels() {
  await loadMineralTexture();
}
const materialCache = new Map<string, THREE.MeshPhysicalMaterial>();
let modelUsers = 0;
export function retainModels() {
  modelUsers++;
}
export function releaseModels() {
  modelUsers = Math.max(0, modelUsers - 1);
  if (!modelUsers) {
    for (const material of materialCache.values()) material.dispose();
    materialCache.clear();
  }
}
function physical(color: string, roughness = 0.2, transmission = 0.7) {
  const key = `${color}/${roughness}/${transmission}`;
  const existing = materialCache.get(key);
  if (existing) return existing;
  const material = new THREE.MeshPhysicalMaterial({
    color,
    map: transmission > 0.35 ? mineralTexture : null,
    bumpMap: transmission > 0.35 ? mineralTexture : null,
    bumpScale: 0.012,
    roughness,
    metalness: 0,
    transmission,
    thickness: 0.35,
    ior: 1.46,
    attenuationColor: new THREE.Color(color),
    attenuationDistance: 2.1,
    envMapIntensity: 0.9,
    clearcoat: 0.25,
    clearcoatRoughness: 0.19,
  });
  material.userData.shared = true;
  materialCache.set(key, material);
  return material;
}
function mesh(geometry: THREE.BufferGeometry, material: THREE.Material) {
  const m = new THREE.Mesh(geometry, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function crystalGeometry(radius: number, height: number, seed: number) {
  const random = seeded(seed);
  const vertices: number[] = [];
  const sides = 6;
  const bottom: THREE.Vector3[] = [],
    top: THREE.Vector3[] = [];
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2;
    const r = radius * (0.94 + random() * 0.12);
    bottom.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    top.push(
      new THREE.Vector3(
        Math.cos(a) * r * 0.96,
        height * (0.76 + random() * 0.06),
        Math.sin(a) * r * 0.96,
      ),
    );
  }
  const tip = new THREE.Vector3(radius * 0.18, height, -radius * 0.1);
  const triangle = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) =>
    vertices.push(...a.toArray(), ...c.toArray(), ...b.toArray());
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    triangle(bottom[i], top[j], top[i]);
    triangle(bottom[i], bottom[j], top[j]);
    triangle(top[i], top[j], tip);
    triangle(bottom[j], bottom[i], new THREE.Vector3());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  const uvs: number[] = [];
  for (let i = 0; i < vertices.length; i += 3)
    uvs.push((vertices[i] / radius + 1) * 0.5, vertices[i + 1] / height);
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.computeVertexNormals();
  return g;
}
function plant(m: GardenMaterial) {
  const g = new THREE.Group(),
    r = seeded(42);
  const leafMat = new THREE.MeshStandardMaterial({
    color: m.color,
    roughness: 0.85,
    side: THREE.DoubleSide,
  });
  if (m.kind === "moss") {
    const geo = new THREE.IcosahedronGeometry(0.018, 0);
    const batch = new THREE.InstancedMesh(geo, leafMat, 1000),
      object = new THREE.Object3D();
    for (let i = 0; i < 1000; i++) {
      const a = r() * Math.PI * 2,
        d = Math.sqrt(r()) * m.radius;
      object.position.set(
        Math.cos(a) * d,
        0.025 +
          Math.sqrt(Math.max(0, m.radius * m.radius - d * d)) * 0.27 +
          r() * 0.025,
        Math.sin(a) * d,
      );
      object.rotation.set(r() * 3, r() * 3, r() * 3);
      object.scale.set(0.5 + r() * 0.6, 0.4 + r() * 0.8, 0.5 + r() * 0.6);
      object.updateMatrix();
      batch.setMatrixAt(i, object.matrix);
      batch.setColorAt(
        i,
        new THREE.Color(m.color).multiplyScalar(0.65 + r() * 0.55),
      );
    }
    batch.receiveShadow = true;
    g.add(batch);
    return g;
  }
  for (let i = 0; i < (m.kind === "grass" ? 13 : 5); i++) {
    const a = i * 2.3999,
      spread = m.radius * 0.8,
      height = m.height * (0.65 + r() * 0.35);
    const end = new THREE.Vector3(
      Math.cos(a) * spread,
      height,
      Math.sin(a) * spread,
    );
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(),
      new THREE.Vector3(end.x * 0.15, height * 0.65, end.z * 0.15),
      end,
    );
    const stem = mesh(
      new THREE.TubeGeometry(curve, 10, 0.009, 4, false),
      leafMat,
    );
    g.add(stem);
    if (m.kind === "grass") {
      const shape = new THREE.Shape();
      shape.moveTo(-0.027, 0);
      shape.quadraticCurveTo(-0.045, height * 0.5, 0.015, height);
      shape.quadraticCurveTo(0.065, height * 0.3, 0.027, 0);
      const leaf = mesh(new THREE.ShapeGeometry(shape, 10), leafMat);
      leaf.rotation.y = a;
      leaf.rotation.z = -0.2 - Math.sin(a) * 0.18;
      g.add(leaf);
    } else if (m.kind === "flowers") {
      const petalMat = new THREE.MeshStandardMaterial({
        color: "#e7d9bc",
        roughness: 0.8,
      });
      const centerMat = new THREE.MeshStandardMaterial({
        color: "#ba975d",
        roughness: 0.9,
      });
      for (let j = 0; j < 7; j++) {
        const t = (j / 7) * Math.PI * 2;
        const p = mesh(new THREE.SphereGeometry(0.036, 8, 6), petalMat);
        p.scale.set(1.1, 0.45, 1.5);
        p.position
          .copy(end)
          .add(new THREE.Vector3(Math.cos(t) * 0.046, 0, Math.sin(t) * 0.046));
        p.rotation.y = -t;
        g.add(p);
      }
      const center = mesh(new THREE.SphereGeometry(0.021, 7, 5), centerMat);
      center.position.copy(end).y += 0.012;
      g.add(center);
    } else {
      for (let j = 1; j <= 3; j++) {
        const t = j / 4;
        for (const side of [-1, 1]) {
          const leaf = mesh(new THREE.SphereGeometry(0.055, 8, 6), leafMat);
          leaf.scale.set(0.55, 0.2, 1.55);
          leaf.position.copy(curve.getPoint(t));
          leaf.position.x += side * 0.055;
          leaf.rotation.y = a + side * 0.6;
          leaf.rotation.z = 0.4;
          g.add(leaf);
        }
      }
    }
  }
  return g;
}
export function makeMaterial(m: GardenMaterial) {
  if (m.group === "botanical") return plant(m);
  const g = new THREE.Group();
  const material = physical(
    m.color,
    m.kind === "sphere" ? 0.08 : 0.17,
    m.kind === "rough" ? 0.42 : 0.77,
  );
  if (m.kind === "sphere") {
    const p = mesh(new THREE.SphereGeometry(m.radius, 28, 20), material);
    p.position.y = m.radius;
    g.add(p);
  } else if (m.kind === "rough") {
    const geo = new THREE.IcosahedronGeometry(m.radius, 1);
    const pos = geo.getAttribute("position"),
      r = seeded(25);
    for (let i = 0; i < pos.count; i++) {
      const f = 0.85 + r() * 0.23;
      pos.setXYZ(i, pos.getX(i) * f, pos.getY(i) * f, pos.getZ(i) * f);
    }
    geo.computeVertexNormals();
    const p = mesh(geo, material);
    p.position.y = m.height * 0.42;
    g.add(p);
  } else if (m.kind === "cluster") {
    const r = seeded(14);
    for (let i = 0; i < 13; i++) {
      const angle = i * 2.399,
        d = i === 0 ? 0 : Math.sqrt(r()) * m.radius * 0.8;
      const height = m.height * (i === 0 ? 1 : 0.35 + r() * 0.55);
      const p = mesh(
        crystalGeometry(0.07 + r() * 0.025, height, i + 5),
        material,
      );
      p.position.set(Math.cos(angle) * d, 0, Math.sin(angle) * d);
      p.rotation.set(
        Math.sin(angle) * 0.12,
        r() * Math.PI,
        Math.cos(angle) * 0.13,
      );
      g.add(p);
    }
  } else g.add(mesh(crystalGeometry(m.radius, m.height, 11), material));
  // Subtle mineral veils inside translucent crystal bodies.
  if (m.kind === "point") {
    const veil = mesh(
      new THREE.PlaneGeometry(m.radius * 0.9, m.height * 0.25),
      new THREE.MeshBasicMaterial({
        color: "#f8faf4",
        transparent: true,
        opacity: 0.065,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    veil.position.set(0, m.height * 0.42, 0);
    veil.rotation.set(0.15, 0.8, 0.35);
    g.add(veil);
  }
  return g;
}
export function makePot(id: string) {
  const def = gardenPots.find((p) => p.id === id)!;
  const g = new THREE.Group();
  const y = def.surface;
  const profile =
    def.form === "pedestal"
      ? [
          [0, 0],
          [0.62, 0],
          [0.7, 0.06],
          [0.69, 0.13],
          [0.43, 0.17],
          [0.3, 0.6],
          [0.4, 0.69],
          [1.12, 0.75],
          [1.38, 0.92],
          [1.49, y],
          [1.44, y + 0.045],
          [1.35, y],
          [1.12, 0.86],
          [0.85, 0.81],
          [0, 0.81],
        ]
      : def.form === "dish"
        ? [
            [0, 0],
            [0.45, 0],
            [0.56, 0.06],
            [1.15, 0.1],
            [1.46, 0.25],
            [1.52, y],
            [1.46, y + 0.035],
            [1.37, y],
            [1.11, 0.18],
            [0, 0.15],
          ]
        : [
            [0, 0],
            [0.65, 0],
            [0.75, 0.06],
            [1.1, 0.15],
            [1.38, y * 0.65],
            [1.49, y],
            [1.44, y + 0.045],
            [1.36, y],
            [1.2, y * 0.55],
            [0.8, 0.16],
            [0, 0.14],
          ];
  const geo = new THREE.LatheGeometry(
    profile.map(([x, y]) => new THREE.Vector2(x, y)),
    96,
  );
  const pos = geo.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getZ(i), pos.getX(i)),
      h = pos.getY(i);
    const wave =
      def.form === "organic"
        ? 1 + 0.025 * Math.sin(a * 7) + 0.012 * Math.cos(a * 13)
        : def.form === "pedestal"
          ? 1 + 0.007 * Math.cos(a * 32)
          : 1;
    pos.setXYZ(
      i,
      pos.getX(i) * wave,
      h + (def.form === "organic" && h > y * 0.5 ? 0.018 * Math.sin(a * 7) : 0),
      pos.getZ(i) * wave,
    );
  }
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    map: ceramicTexture(def.color),
    roughness: def.form === "organic" ? 0.82 : 0.32,
    metalness: 0.03,
  });
  g.add(mesh(geo, mat));
  // A restrained moon detail connects the pot to the existing brand collection.
  const crescent = new THREE.Shape();
  crescent.absarc(0, 0, 0.065, 0.4, Math.PI * 1.87, false);
  crescent.quadraticCurveTo(-0.045, 0.008, 0.06, 0.025);
  const moon = mesh(
    new THREE.ShapeGeometry(crescent, 20),
    new THREE.MeshStandardMaterial({
      color: "#b39b6e",
      metalness: 0.7,
      roughness: 0.3,
      side: THREE.DoubleSide,
    }),
  );
  moon.position.set(0, def.form === "pedestal" ? y * .88 : y * .72, def.form === "dish" ? 1.50 : 1.43);
  moon.rotation.x = -0.25;
  g.add(moon);
  return g;
}
export function makeSand(d: GardenDocument) {
  const g = new THREE.Group();
  const y = gardenPots.find((p) => p.id === d.pot)!.surface - 0.035;
  const color = gardenSands.find((s) => s.id === d.sand)!.color;
  const base = mesh(
    new THREE.CylinderGeometry(1.365, 1.3, 0.055, 64),
    new THREE.MeshStandardMaterial({ color, roughness: 0.9 }),
  );
  base.position.y = y - 0.04;
  g.add(base);
  const count = 900;
  const geo = new THREE.DodecahedronGeometry(0.035, 0);
  const mat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    map: mineralTexture,
    roughness: 0.48,
    metalness: 0.06,
  });
  const batch = new THREE.InstancedMesh(geo, mat, count);
  batch.castShadow = false;
  batch.receiveShadow = true;
  const r = seeded(83),
    o = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const a = r() * Math.PI * 2,
      rad = Math.sqrt(r()) * 1.33;
    const x = Math.cos(a) * rad,
      z = Math.sin(a) * rad;
    o.position.set(x, y + r() * 0.035, z);
    o.rotation.set(r() * 3, r() * 3, r() * 3);
    o.scale.set(0.6 + r() * 0.65, 0.45 + r() * 0.65, 0.7 + r() * 0.6);
    o.updateMatrix();
    batch.setMatrixAt(i, o.matrix);
    const secondary = d.secondSand && ((x + 1.34) / 2.68) * 100 > d.mix;
    const c = new THREE.Color(
      secondary ? gardenSands.find((s) => s.id === d.secondSand)!.color : color,
    );
    c.multiplyScalar(0.85 + r() * 0.25);
    batch.setColorAt(i, c);
  }
  g.add(batch);
  return g;
}
export function makePlaced(item: PlacedMaterial, pot: string) {
  const m = gardenMaterials.find((m) => m.id === item.material)!;
  const g = makeMaterial(m);
  g.scale.setScalar(gardenSizes.find((s) => s.id === item.size)!.scale);
  g.position.set(item.x, gardenPots.find((p) => p.id === pot)!.surface, item.z);
  g.rotation.y = item.rotation;
  g.userData.instanceId = item.id;
  return g;
}
export function setEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const target = pmrem.fromScene(room, 0.04);
  scene.environment = target.texture;
  pmrem.dispose();
  room.dispose();
  return target;
}
export function lightScene(scene: THREE.Scene, shadows = true) {
  scene.add(new THREE.HemisphereLight("#fff7e8", "#8d8b78", 0.6));
  const key = new THREE.DirectionalLight("#fff4dc", 2.4);
  key.position.set(-3, 7, 5);
  key.castShadow = shadows;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, {
    left: -4,
    right: 4,
    top: 4,
    bottom: -4,
    near: 0.1,
    far: 20,
  });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.025;
  key.shadow.radius = 4;
  scene.add(key);
  const fill = new THREE.DirectionalLight("#dce9ed", 0.7);
  fill.position.set(5, 3, -4);
  scene.add(fill);
}
export function disposeGroup(group: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>(),
    materials = new Set<THREE.Material>(),
    textures = new Set<THREE.Texture>();
  group.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      geometries.add(o.geometry);
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (m.userData.shared) continue;
        materials.add(m);
        const map = (m as THREE.MeshStandardMaterial).map;
        if (map && !map.userData.shared) textures.add(map);
      }
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
}
let thumbnailResult: Promise<Record<string, string>> | null = null;
export function createThumbnails() {
  if (!thumbnailResult)
    thumbnailResult = renderThumbnails().catch((error) => {
      thumbnailResult = null;
      throw error;
    });
  return thumbnailResult;
}
async function renderThumbnails() {
  await prepareModels();
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: "low-power",
  });
  retainModels();
  renderer.setSize(220, 190);
  renderer.setPixelRatio(1);
  renderer.setClearColor("#eee7dc", 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  const scene = new THREE.Scene();
  const env = setEnvironment(renderer, scene);
  lightScene(scene, false);
  const camera = new THREE.PerspectiveCamera(33, 220 / 190, 0.01, 30);
  const out: Record<string, string> = {};
  const entries = [
    ...gardenPots.map((p) => ({ id: p.id, group: makePot(p.id), pot: true })),
    ...gardenSands.map((s) => ({
      id: "sand-" + s.id,
      group: makeSand({
        version: 1,
        name: "",
        pot: "celadon",
        sand: s.id,
        secondSand: null,
        mix: 50,
        items: [],
      }),
      pot: true,
    })),
    ...gardenMaterials.map((m) => ({
      id: m.id,
      group: makeMaterial(m),
      pot: false,
    })),
  ];
  for (const [i, entry] of entries.entries()) {
    const box = new THREE.Box3().setFromObject(entry.group),
      size = box.getSize(new THREE.Vector3()),
      center = box.getCenter(new THREE.Vector3());
    const span = Math.max(size.x, size.y, size.z, 0.4);
    camera.position.set(
      center.x + span * 1.25,
      center.y + span * 1.05,
      center.z + span * 1.9,
    );
    camera.lookAt(center);
    scene.add(entry.group);
    renderer.render(scene, camera);
    out[entry.id] = renderer.domElement.toDataURL("image/webp");
    scene.remove(entry.group);
    if (i % 4 === 0)
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => resolve()),
      );
  }
  for (const entry of entries) disposeGroup(entry.group);
  env.dispose();
  renderer.dispose();
  renderer.forceContextLoss();
  releaseModels();
  return out;
}
