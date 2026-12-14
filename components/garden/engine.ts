import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  gardenPots,
  gardenMaterials,
  gardenSizes,
  materialRadius,
  placementProblem,
  type PlacedMaterial,
} from "@/lib/garden-designer";
import {
  makePot,
  makeSand,
  makePlaced,
  makeMaterial,
  lightScene,
  setEnvironment,
  disposeGroup,
  retainModels,
  releaseModels,
} from "./models";
import type { GardenSceneProps, SceneApi } from "./GardenScene";
export class GardenEngine implements SceneApi {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private content = new THREE.Group();
  private ground: THREE.Mesh;
  private env: THREE.WebGLRenderTarget;
  private getProps: () => GardenSceneProps;
  private observer: ResizeObserver;
  private frame = 0;
  private dirty = true;
  private invalidate = () => {
    this.dirty = true;
  };
  private disposed = false;
  private documentKey = "";
  private ring = new THREE.Group();
  private ghost: THREE.Group | null = null;
  private ghostKey = "";
  private ray = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private ghostItem: PlacedMaterial | null = null;
  private ghostValid = false;
  private down: {
    x: number;
    y: number;
    item: PlacedMaterial | null;
    candidate: PlacedMaterial | null;
    planeX: number;
    planeZ: number;
  } | null = null;
  constructor(
    private host: HTMLDivElement,
    getProps: () => GardenSceneProps,
  ) {
    this.getProps = getProps;
    this.scene.background = new THREE.Color("#efece6");
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
    retainModels();
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.4));
    this.renderer.setClearColor("#eee8de", 0);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    this.camera.position.set(4.2, 3.9, 5.8);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 0.9, 0);
    this.controls.enableDamping = true;
    this.controls.addEventListener("change", this.invalidate);
    this.controls.enablePan = false;
    this.controls.minDistance = 3.8;
    this.controls.maxDistance = 12;
    this.controls.minPolarAngle = 0.025;
    this.controls.maxPolarAngle = Math.PI * 0.47;
    this.controls.update();
    this.env = setEnvironment(this.renderer, this.scene);
    lightScene(this.scene);
    this.scene.add(this.content, this.ring);
    this.ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: "#ddd0bb", roughness: 0.96 }),
    );
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.position.y = -0.015;
    this.ground.receiveShadow = true;
    this.scene.add(this.ground);
    const canvas = this.renderer.domElement;
    canvas.setAttribute("aria-label", "晶石花园三维视图");
    canvas.style.touchAction = "none";
    canvas.tabIndex = 0;
    this.host.prepend(canvas);
    canvas.addEventListener("pointerdown", this.onDown);
    canvas.addEventListener("pointermove", this.onMove);
    canvas.addEventListener("pointerup", this.onUp);
    canvas.addEventListener("pointercancel", this.onCancel);
    canvas.addEventListener("pointerleave", this.onLeave);
    canvas.addEventListener("webglcontextlost", this.onContextLost);
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(host);
    this.resize();
    this.loop();
  }
  private onContextLost = (event: Event) => {
    event.preventDefault();
    this.getProps().onNotice(
      "三维视图已暂停，请刷新页面恢复；已保存的设计仍会保留。",
    );
  };
  private resize() {
    const w = this.host.clientWidth,
      h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }
  private loop = () => {
    if (this.disposed) return;
    this.controls.update();
    if (this.dirty) {
      this.renderer.render(this.scene, this.camera);
      this.dirty = false;
    }
    this.frame = requestAnimationFrame(this.loop);
  };
  update(p: GardenSceneProps) {
    this.dirty = true;
    this.controls.enabled = p.mode === "view" && !p.placing;
    const key = JSON.stringify(p.document);
    if (key !== this.documentKey) {
      // Replace only after disposing the previous scene objects.
      const old = this.content;
      this.scene.remove(old);
      disposeGroup(old);
      this.content = new THREE.Group();
      this.scene.add(this.content);
      this.content.add(makePot(p.document.pot), makeSand(p.document));
      for (const item of p.document.items)
        this.content.add(makePlaced(item, p.document.pot));
      this.documentKey = key;
    }
    const ghostKey = p.placing
      ? `${p.placing.material}/${p.placing.size}/${p.document.pot}`
      : "";
    if (ghostKey !== this.ghostKey) {
      if (this.ghost) {
        this.scene.remove(this.ghost);
        disposeGroup(this.ghost);
        this.ghost = null;
      }
      if (p.placing) {
        const def = gardenMaterials.find((m) => m.id === p.placing!.material)!;
        this.ghost = makeMaterial(def);
        this.ghost.scale.setScalar(
          gardenSizes.find((s) => s.id === p.placing!.size)!.scale,
        );
        this.ghost.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            const old = o.material as THREE.Material;
            const mat = old.clone() as THREE.MeshPhysicalMaterial;
            mat.userData.shared = false;
            mat.transparent = true;
            mat.opacity = 0.55;
            mat.depthWrite = false;
            if ("transmission" in mat) mat.transmission = 0.15;
            o.material = mat;
            if (!old.userData.shared) old.dispose();
          }
        });
        this.ghost.visible = false;
        this.scene.add(this.ghost);
      }
      this.ghostKey = ghostKey;
      this.ghostItem = null;
    }
    this.updateRing();
  }
  private updateRing() {
    disposeGroup(this.ring);
    this.ring.clear();
    const p = this.getProps(),
      item = p.document.items.find((i) => i.id === p.selected);
    if (!item) return;
    const circle = new THREE.Mesh(
      new THREE.RingGeometry(
        materialRadius(item) + 0.045,
        materialRadius(item) + 0.062,
        64,
      ),
      new THREE.MeshBasicMaterial({
        color: "#aa8b59",
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    circle.rotation.x = -Math.PI / 2;
    circle.position.set(
      item.x,
      gardenPots.find((c) => c.id === p.document.pot)!.surface + 0.005,
      item.z,
    );
    this.ring.add(circle);
  }
  private point(event: PointerEvent) {
    const box = this.renderer.domElement.getBoundingClientRect();
    this.pointer.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      (-(event.clientY - box.top) / box.height) * 2 + 1,
    );
    this.ray.setFromCamera(this.pointer, this.camera);
    this.plane.constant = -gardenPots.find(
      (p) => p.id === this.getProps().document.pot,
    )!.surface;
    const v = new THREE.Vector3();
    return this.ray.ray.intersectPlane(this.plane, v);
  }
  private picked(event: PointerEvent) {
    this.point(event);
    const hits = this.ray.intersectObjects(this.content.children, true);
    for (const hit of hits) {
      let object: THREE.Object3D | null = hit.object;
      while (object && object !== this.content) {
        if (object.userData.instanceId)
          return (
            this.getProps().document.items.find(
              (i) => i.id === object!.userData.instanceId,
            ) ?? null
          );
        object = object.parent;
      }
    }
    return null;
  }
  private preview(event: PointerEvent) {
    this.dirty = true;
    const p = this.getProps(),
      v = this.point(event);
    if (!v || !p.placing || !this.ghost) return;
    const item = {
      id: "placing",
      material: p.placing.material,
      size: p.placing.size,
      x: v.x,
      z: v.z,
      rotation: 0,
    };
    this.ghostValid = !placementProblem(p.document, item);
    this.ghostItem = item;
    this.ghost.position.set(
      v.x,
      gardenPots.find((c) => c.id === p.document.pot)!.surface,
      v.z,
    );
    this.ghost.visible = true;
    this.renderer.domElement.style.cursor = this.ghostValid
      ? "copy"
      : "not-allowed";
  }
  private onDown = (event: PointerEvent) => {
    const p = this.getProps();
    if (p.mode === "view" && !p.placing) return;
    this.renderer.domElement.setPointerCapture(event.pointerId);
    const item = p.placing ? null : this.picked(event);
    const start = this.point(event);
    this.down = {
      x: event.clientX,
      y: event.clientY,
      item,
      candidate: null,
      planeX: start?.x ?? 0,
      planeZ: start?.z ?? 0,
    };
    if (item) p.onSelect(item.id);
    else if (!p.placing) p.onSelect(null);
    if (p.placing) this.preview(event);
  };
  private onMove = (event: PointerEvent) => {
    this.dirty = true;
    const p = this.getProps();
    if (p.placing) {
      this.preview(event);
      return;
    }
    if (!this.down?.item) return;
    const v = this.point(event);
    if (!v) return;
    const candidate = {
      ...this.down.item,
      x: this.down.item.x + v.x - this.down.planeX,
      z: this.down.item.z + v.z - this.down.planeZ,
    };
    const problem = placementProblem(p.document, candidate);
    this.renderer.domElement.style.cursor = problem
      ? "not-allowed"
      : "grabbing";
    if (problem) return;
    this.down.candidate = candidate;
    const object = this.content.children.find(
      (o) => o.userData.instanceId === candidate.id,
    );
    if (object) {
      object.position.x = candidate.x;
      object.position.z = candidate.z;
    }
    if (this.ring.children[0])
      this.ring.children[0].position.set(
        candidate.x,
        gardenPots.find((c) => c.id === p.document.pot)!.surface + 0.005,
        candidate.z,
      );
  };
  private onUp = (event: PointerEvent) => {
    const p = this.getProps();
    if (
      p.placing &&
      this.down &&
      Math.hypot(event.clientX - this.down.x, event.clientY - this.down.y) < 15
    ) {
      this.preview(event);
      if (this.ghostItem && this.ghostValid)
        p.onPlace({ ...this.ghostItem, id: crypto.randomUUID() });
      else if (this.ghostItem)
        p.onNotice(
          placementProblem(p.document, this.ghostItem) ||
            "请在盆内选择一个位置。",
        );
    } else if (this.down?.candidate) p.onMove(this.down.candidate);
    this.down = null;
    this.renderer.domElement.style.cursor = "auto";
  };
  private onCancel = () => {
    this.dirty = true;
    if (this.down?.item) {
      const original = this.down.item,
        o = this.content.children.find(
          (c) => c.userData.instanceId === original.id,
        );
      if (o) {
        o.position.x = original.x;
        o.position.z = original.z;
      }
    }
    this.down = null;
    this.updateRing();
  };
  private onLeave = () => {
    this.dirty = true;
    if (this.ghost && !this.down) this.ghost.visible = false;
  };
  view(view: "perspective" | "top" | "front") {
    const y = gardenPots.find(
      (p) => p.id === this.getProps().document.pot,
    )!.surface;
    this.controls.target.set(0, y + 0.45, 0);
    this.camera.position.copy(
      view === "top"
        ? new THREE.Vector3(0, y + 8, 0.01)
        : view === "front"
          ? new THREE.Vector3(0, y + 1, 8.4)
          : new THREE.Vector3(4.8, y + 4.2, 6.7),
    );
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
  zoom(factor: number) {
    this.camera.position
      .sub(this.controls.target)
      .multiplyScalar(factor)
      .add(this.controls.target);
    this.controls.update();
  }
  exportImage() {
    const position = this.camera.position.clone(),
      target = this.controls.target.clone();
    const ringVisible = this.ring.visible,
      ghostVisible = this.ghost?.visible;
    this.ring.visible = false;
    if (this.ghost) this.ghost.visible = false;
    const previousSize = this.renderer.getSize(new THREE.Vector2());
    this.renderer.setSize(600, 600, false);
    this.camera.aspect = 1;
    this.camera.updateProjectionMatrix();
    const sheet = document.createElement("canvas");
    sheet.width = 1800;
    sheet.height = 740;
    const ctx = sheet.getContext("2d")!;
    ctx.fillStyle = "#f4efe6";
    ctx.fillRect(0, 0, 1800, 740);
    ctx.fillStyle = "#51463d";
    ctx.font = "28px serif";
    ctx.fillText(this.getProps().document.name, 40, 47);
    for (const [i, view] of (
      ["perspective", "top", "front"] as const
    ).entries()) {
      this.view(view);
      ctx.drawImage(this.renderer.domElement, i * 600 + 12, 80, 576, 576);
      ctx.fillStyle = "#51463d";
      ctx.font = "20px sans-serif";
      ctx.fillText(["整体", "俯视", "正面"][i], i * 600 + 30, 700);
    }
    this.renderer.setSize(previousSize.x, previousSize.y);
    this.camera.aspect = previousSize.x / previousSize.y;
    this.camera.updateProjectionMatrix();
    this.camera.position.copy(position);
    this.controls.target.copy(target);
    this.controls.update();
    this.ring.visible = ringVisible;
    if (this.ghost) this.ghost.visible = !!ghostVisible;
    return sheet.toDataURL("image/png");
  }
  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.controls.dispose();
    const c = this.renderer.domElement;
    c.removeEventListener("pointerdown", this.onDown);
    c.removeEventListener("pointermove", this.onMove);
    c.removeEventListener("pointerup", this.onUp);
    c.removeEventListener("pointercancel", this.onCancel);
    c.removeEventListener("pointerleave", this.onLeave);
    c.removeEventListener("webglcontextlost", this.onContextLost);
    disposeGroup(this.scene);
    this.scene.traverse((o) => {
      if (o instanceof THREE.DirectionalLight) o.shadow.dispose();
    });
    this.env.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    releaseModels();
    c.remove();
  }
}
