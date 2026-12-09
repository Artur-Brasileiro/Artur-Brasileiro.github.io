/**
 * Visualizador das peças da v2 (seção "V2" da página da CNC): uma peça por vez,
 * girando devagar, que a pessoa pode arrastar e aproximar.
 *
 * three puro, como o simulador (a página não carrega o r3f). Desenha sob
 * demanda: só enquanto gira, enquanto a pessoa mexe ou numa transição, e para
 * quando o canvas sai da tela.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { applyGaussianPrefilter } from "@/components/three/pmrem";

export const PARTS_GLB = "/projetos/cnc/pecas-v2.glb";

/** vista de partida: três-quartos, um pouco de cima */
const AZ = Math.PI * 0.22;
const EL = 0.5;

export class PartsScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(30, 1, 1, 5000);
  private controls: OrbitControls;
  private parts = new Map<string, THREE.Object3D>();
  private current: THREE.Object3D | null = null;
  private raf = 0;
  private visible = true;
  private spin: boolean;
  private io: IntersectionObserver;
  private ro: ResizeObserver;
  /** a pessoa mexeu: a rotação sozinha para até trocar de peça */
  private touched = false;
  /** transição de câmera ao trocar de peça */
  private fly: { from: THREE.Vector3; to: THREE.Vector3; fromT: THREE.Vector3; t: number } | null = null;
  private last = 0;
  private disposed = false;

  constructor(
    private canvas: HTMLCanvasElement,
    opts: { reducedMotion: boolean },
  ) {
    this.spin = !opts.reducedMotion;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }));
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    r.outputColorSpace = THREE.SRGBColorSpace;

    const pm = new THREE.PMREMGenerator(r);
    applyGaussianPrefilter(pm);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(-1, 2, 1.5);
    this.scene.add(key, new THREE.HemisphereLight(0xffffff, 0x8a8170, 0.5));

    const c = (this.controls = new OrbitControls(this.camera, canvas));
    c.enableDamping = true;
    c.dampingFactor = 0.12;
    c.enablePan = false;
    c.addEventListener("start", () => {
      this.touched = true;
      this.fly = null;
    });
    c.addEventListener("change", () => this.wake());

    this.io = new IntersectionObserver((entries) => {
      // várias mudanças no mesmo lote: vale a última
      this.visible = entries[entries.length - 1].isIntersecting;
      if (this.visible) this.wake();
    });
    this.io.observe(canvas);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    document.addEventListener("visibilitychange", this.onVisibility);
    this.resize();
  }

  async load(url = PARTS_GLB) {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.loadAsync(url);
    if (this.disposed) return;
    // cópia: adicionar à cena tira o nó de gltf.scene.children no meio do laço
    for (const node of [...gltf.scene.children]) {
      const id = (node.userData.part as string) || node.name;
      node.visible = false;
      this.parts.set(id, node);
      this.scene.add(node);
    }
    await this.renderer.compileAsync(this.scene, this.camera);
  }

  has(id: string) {
    return this.parts.has(id);
  }

  /** mostra uma peça e leva a câmera até ela (sem transição na primeira vez) */
  show(id: string) {
    const part = this.parts.get(id);
    if (!part || part === this.current) return;
    const first = !this.current;
    if (this.current) this.current.visible = false;
    part.visible = true;
    this.current = part;
    this.touched = false;

    const box = new THREE.Box3().setFromObject(part);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const fit = Math.min(fov, 2 * Math.atan(Math.tan(fov / 2) * this.camera.aspect));
    const dist = (sphere.radius / Math.sin(fit / 2)) * 1.05;
    const dir = this.fly || first ? new THREE.Vector3(Math.cos(EL) * Math.sin(AZ), Math.sin(EL), Math.cos(EL) * Math.cos(AZ)) : this.camera.position.clone().sub(this.controls.target).normalize();
    const to = sphere.center.clone().addScaledVector(dir, dist);
    this.controls.minDistance = dist * 0.45;
    this.controls.maxDistance = dist * 2.2;
    this.camera.near = dist / 50;
    this.camera.far = dist * 20;
    this.camera.updateProjectionMatrix();
    if (first) {
      this.camera.position.copy(to);
      this.controls.target.copy(sphere.center);
    } else {
      this.fly = { from: this.camera.position.clone(), to, fromT: this.controls.target.clone(), t: 0 };
      this.flyTarget = sphere.center.clone();
    }
    this.wake();
  }
  private flyTarget = new THREE.Vector3();

  private resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.wake();
  }

  /** dentro do quadro, o change do OrbitControls só pede mais um quadro (agendar outro rAF ali rodava dois por quadro) */
  private ticking = false;
  private again = false;

  private wake() {
    if (this.ticking) {
      this.again = true;
      return;
    }
    if (this.raf || this.disposed) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.raf = 0;
    this.ticking = true;
    this.again = false;
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    let busy = false;
    if (this.fly) {
      const f = this.fly;
      f.t = Math.min(1, f.t + dt / 0.6);
      const e = 1 - Math.pow(1 - f.t, 3);
      this.camera.position.lerpVectors(f.from, f.to, e);
      this.controls.target.lerpVectors(f.fromT, this.flyTarget, e);
      if (f.t >= 1) this.fly = null;
      busy = true;
    } else if (this.spin && !this.touched && this.current) {
      // gira a câmera em volta da peça, ~40 s por volta
      const off = this.camera.position.clone().sub(this.controls.target);
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), dt * ((Math.PI * 2) / 40));
      this.camera.position.copy(this.controls.target).add(off);
      busy = true;
    }
    // o damping precisa de alguns quadros para assentar
    busy = this.controls.update() || busy;
    this.renderer.render(this.scene, this.camera);
    this.ticking = false;
    if ((busy || this.again) && !this.disposed && this.visible && document.visibilityState === "visible") this.raf = requestAnimationFrame(this.tick);
  };

  private onVisibility = () => {
    if (document.visibilityState === "visible") this.wake();
  };

  dispose() {
    this.disposed = true;
    document.removeEventListener("visibilitychange", this.onVisibility);
    cancelAnimationFrame(this.raf);
    this.io.disconnect();
    this.ro.disconnect();
    this.controls.dispose();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.dispose());
      }
    });
    this.scene.environment?.dispose();
    this.renderer.dispose();
  }
}
