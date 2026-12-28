import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { Rotate3d, Cog } from "lucide-react";
import { Component, useEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from "react";
import * as THREE from "three";

/* ================= shared materials (built once, reused) ================= */
const MAT = {
  chrome: new THREE.MeshStandardMaterial({ color: "#eef2f6", metalness: 1, roughness: 0.13, envMapIntensity: 1.35 }),
  race: new THREE.MeshStandardMaterial({ color: "#c3ccd6", metalness: 0.96, roughness: 0.27, envMapIntensity: 1.15 }),
  steel: new THREE.MeshStandardMaterial({ color: "#aab6c2", metalness: 0.92, roughness: 0.34, envMapIntensity: 1.05 }),
  brass: new THREE.MeshStandardMaterial({ color: "#d9a441", metalness: 1, roughness: 0.32, envMapIntensity: 1.2 }),
  amberMetal: new THREE.MeshStandardMaterial({ color: "#f0a90a", metalness: 0.85, roughness: 0.3, envMapIntensity: 1.1 }),
};

const v2 = (pts: Array<[number, number]>) => pts.map(([x, y]) => new THREE.Vector2(x, y));

/* ================= ball bearing ================= */
function Bearing({ drag }: { drag: DragState }) {
  const outer = useRef<THREE.Mesh>(null!);
  const inner = useRef<THREE.Mesh>(null!);
  const balls = useRef<THREE.Group>(null!);

  const outerGeo = useMemo(
    () =>
      new THREE.LatheGeometry(
        v2([
          [2.2, -0.38], [2.58, -0.38], [2.58, 0.38], [2.2, 0.38],
          [2.2, 0.2], [2.31, 0.09], [2.33, 0], [2.31, -0.09], [2.2, -0.2], [2.2, -0.38],
        ]),
        80
      ),
    []
  );
  const innerGeo = useMemo(
    () =>
      new THREE.LatheGeometry(
        v2([
          [1.34, -0.38], [1.8, -0.38], [1.8, -0.2], [1.69, -0.09], [1.67, 0],
          [1.69, 0.09], [1.8, 0.2], [1.8, 0.38], [1.34, 0.38], [1.34, -0.38],
        ]),
        80
      ),
    []
  );
  const ballGeo = useMemo(() => new THREE.SphereGeometry(0.34, 28, 28), []);
  const ballPos = useMemo(
    () => Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * Math.PI * 2;
      return [Math.cos(a) * 2, 0, Math.sin(a) * 2] as [number, number, number];
    }),
    []
  );

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    outer.current.rotation.y += d * 0.22;
    inner.current.rotation.y -= d * 0.34;
    balls.current.rotation.y += d * 0.6 + Math.abs(drag.vel) * 0.8;
  });

  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh ref={outer} geometry={outerGeo} material={MAT.race} />
      <mesh ref={inner} geometry={innerGeo} material={MAT.race} />
      <group ref={balls}>
        {ballPos.map((p, i) => (
          <mesh key={i} geometry={ballGeo} material={MAT.chrome} position={p} />
        ))}
        <mesh material={MAT.brass} position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2, 0.05, 10, 72]} />
        </mesh>
        <mesh material={MAT.brass} position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2, 0.05, 10, 72]} />
        </mesh>
      </group>
    </group>
  );
}

/* ================= hex bolt ================= */
function Bolt(props: { position: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  const threads = useMemo(() => Array.from({ length: 8 }, (_, i) => -0.62 - i * 0.27), []);
  return (
    <group {...props}>
      <mesh material={MAT.steel} position={[0, 0.21, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.42, 6]} />
      </mesh>
      <mesh material={MAT.steel} position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.74, 0.74, 0.1, 32]} />
      </mesh>
      <mesh material={MAT.steel} position={[0, -1.3, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 2.5, 24]} />
      </mesh>
      {threads.map((y, i) => (
        <mesh key={i} material={MAT.chrome} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3, 0.028, 8, 28]} />
        </mesh>
      ))}
    </group>
  );
}

/* ================= gear & nut ================= */
function toothedShape(teeth: number, ro: number, ri: number, hole: number, round: boolean) {
  const s = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts: Array<[number, number]> = round
      ? [[ri, a], [ri, a + step * 0.3], [ro, a + step * 0.42], [ro, a + step * 0.7], [ri, a + step * 0.82]]
      : [[ro, a], [ro, a + step * (i === teeth - 1 ? 0.999 : 1)]];
    pts.forEach(([r, ang], j) => {
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (i === 0 && j === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    });
  }
  s.closePath();
  const h = new THREE.Path();
  h.absarc(0, 0, hole, 0, Math.PI * 2, true);
  s.holes.push(h);
  return s;
}

function Gear(props: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(toothedShape(14, 1.12, 0.88, 0.34, true), {
      depth: 0.32, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 2, steps: 1,
    });
    g.translate(0, 0, -0.16);
    return g;
  }, []);
  useFrame((_, dt) => {
    ref.current.rotation.z -= Math.min(dt, 0.05) * 0.35;
  });
  return <mesh ref={ref} geometry={geo} material={MAT.amberMetal} rotation={[0.45, -0.35, 0]} {...props} />;
}

function Nut(props: { position: [number, number, number]; scale?: number }) {
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(toothedShape(6, 0.62, 0.62, 0.3, false), {
      depth: 0.34, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2, steps: 1,
    });
    g.translate(0, 0, -0.17);
    return g;
  }, []);
  return (
    <Float speed={2.2} rotationIntensity={0.5} floatIntensity={0.9}>
      <mesh geometry={geo} material={MAT.steel} rotation={[0.7, 0.4, 0.2]} {...props} />
    </Float>
  );
}

/* ================= dust particles ================= */
function Dust() {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const n = 170;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = -4 + Math.random() * 4.5;
    }
    return arr;
  }, []);
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.25;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ffb703" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ================= rig: drag + scroll + pointer parallax ================= */
type DragState = { rot: number; vel: number; pitch: number; dragging: boolean; lastX: number; lastY: number };

function Rig({ drag }: { drag: DragState }) {
  const root = useRef<THREE.Group>(null!);
  const { viewport } = useThree();
  const base = viewport.width < 7.4 ? Math.max(0.6, viewport.width / 7.4) : 1;

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    if (!drag.dragging) {
      drag.vel *= 0.94;
      drag.rot += drag.vel + d * 0.12;
      drag.pitch = THREE.MathUtils.damp(drag.pitch, 0, 1.4, d);
    }
    const scroll = THREE.MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1.4);
    const g = root.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, drag.rot + state.pointer.x * 0.22, 6, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.3 + drag.pitch - state.pointer.y * 0.12 + scroll * 0.55, 6, d);
    g.position.y = scroll * 1.7 + Math.sin(state.clock.elapsedTime * 0.5) * 0.07;
    g.scale.setScalar(base * (1 - scroll * 0.12));
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.35, 4, d);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.2 + state.pointer.y * 0.25, 4, d);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={root}>
      <Bearing drag={drag} />
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.7}>
        <Bolt position={[-2.75, -1.35, -1.4]} rotation={[0.15, 0, 0.55]} scale={0.85} />
      </Float>
      <Gear position={[2.55, 1.8, -1.9]} />
      <Nut position={[2.45, -2.0, -0.5]} scale={0.95} />
    </group>
  );
}

/* ================= fallback (no WebGL) ================= */
function Fallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="absolute h-72 w-72 rounded-full bg-amber/15 blur-3xl" />
      <Cog className="animate-spin-slow h-44 w-44 text-amber/80" strokeWidth={1} />
      <Cog className="animate-spin-slow absolute mt-32 ml-32 h-20 w-20 text-sky/50" strokeWidth={1.2} />
    </div>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

/* ================= main export ================= */
export default function HeroScene() {
  const drag = useRef<DragState>({ rot: 0.4, vel: 0, pitch: 0, dragging: false, lastX: 0, lastY: 0 }).current;
  const [touched, setTouched] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  /* pause the render loop entirely while the hero is off-screen */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [ok] = useState(() => {
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  });

  const down = (e: PointerEvent<HTMLDivElement>) => {
    drag.dragging = true;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    setTouched(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.dragging) return;
    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.vel = dx * 0.0045;
    drag.rot += dx * 0.0045;
    drag.pitch = THREE.MathUtils.clamp(drag.pitch + dy * 0.003, -0.65, 0.65);
  };
  const up = () => {
    drag.dragging = false;
  };

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      aria-label="Interactive 3D bearing assembly — drag to spin"
      role="img"
    >
      {ok ? (
        <SceneBoundary>
          <Canvas
            frameloop={inView ? "always" : "never"}
            dpr={[1, 1.8]}
            camera={{ fov: 36, position: [0, 0.2, 9.6] }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.25} />
            <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffe9c4" />
            <Rig drag={drag} />
            <Dust />
            <Environment resolution={256} frames={1}>
              <Lightformer intensity={3.6} position={[0, 4, 3]} scale={[9, 3, 1]} color="#fff4dd" form="rect" />
              <Lightformer intensity={2.6} position={[-5, 1, -1]} rotation={[0, Math.PI / 2, 0]} scale={[7, 2, 1]} color="#ffb703" form="rect" />
              <Lightformer intensity={2} position={[5, -1, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[7, 2, 1]} color="#7fd1ff" form="rect" />
              <Lightformer intensity={1} position={[0, -4, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[9, 9, 1]} color="#123a5c" form="rect" />
            </Environment>
          </Canvas>
        </SceneBoundary>
      ) : (
        <Fallback />
      )}

      {/* drag hint */}
      <div
        className={`pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-sky/20 bg-abyss/70 px-4 py-1.5 backdrop-blur-sm transition-opacity duration-700 ${touched ? "opacity-0" : "opacity-100"}`}
      >
        <Rotate3d className="h-3.5 w-3.5 text-amber" />
        <span className="font-mono text-[10px] tracking-[0.22em] text-sky/80 uppercase">Drag to spin</span>
      </div>
    </div>
  );
}
