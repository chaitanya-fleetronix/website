"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/types";

/* Palette (mirrors design tokens; three.js needs numeric colours) */
const BRAND = "#a51c30";
const ROSE = "#e6a6b1";
const DEEP = "#450c14";
const STEEL = "#3a2a31";
const STEEL_DARK = "#241a1f";
const PANEL = "#5e1d29";
const PANEL_LIGHT = "#732433";

const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);

interface SceneProps {
  animate: boolean;
}

/* ------------------------------------------------------------------ */
/* Shipping container                                                  */
/* ------------------------------------------------------------------ */

const C_LEN = 2.6;
const C_H = 1.05;
const C_W = 1.05;

/** Corrugated, corner-posted container with a lock-bar door end at +x. */
function Container() {
  const ribs = useMemo(() => {
    const out: number[] = [];
    const count = 16;
    for (let i = 0; i < count; i++) out.push(-C_LEN / 2 + 0.16 + (i * (C_LEN - 0.32)) / (count - 1));
    return out;
  }, []);

  return (
    <group>
      {/* Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[C_LEN, C_H, C_W]} />
        <meshStandardMaterial color={PANEL} metalness={0.35} roughness={0.55} />
      </mesh>

      {/* Corrugation on both long sides */}
      {ribs.map((x) =>
        [1, -1].map((side) => (
          <mesh key={`${x}-${side}`} position={[x, 0, (side * C_W) / 2 + side * 0.012]}>
            <boxGeometry args={[0.055, C_H - 0.12, 0.024]} />
            <meshStandardMaterial color={PANEL_LIGHT} metalness={0.4} roughness={0.5} />
          </mesh>
        )),
      )}

      {/* Roof ribs */}
      {ribs.filter((_, i) => i % 2 === 0).map((x) => (
        <mesh key={`roof-${x}`} position={[x, C_H / 2 + 0.01, 0]}>
          <boxGeometry args={[0.05, 0.02, C_W - 0.14]} />
          <meshStandardMaterial color={PANEL_LIGHT} metalness={0.4} roughness={0.5} />
        </mesh>
      ))}

      {/* Corner posts */}
      {[1, -1].map((sx) =>
        [1, -1].map((sz) => (
          <mesh key={`post-${sx}-${sz}`} position={[(sx * C_LEN) / 2, 0, (sz * C_W) / 2]}>
            <boxGeometry args={[0.09, C_H + 0.04, 0.09]} />
            <meshStandardMaterial color={STEEL_DARK} metalness={0.6} roughness={0.4} />
          </mesh>
        )),
      )}

      {/* Top and bottom rails */}
      {[1, -1].map((sy) =>
        [1, -1].map((sz) => (
          <mesh key={`rail-${sy}-${sz}`} position={[0, (sy * C_H) / 2, (sz * C_W) / 2]}>
            <boxGeometry args={[C_LEN, 0.06, 0.07]} />
            <meshStandardMaterial color={STEEL} metalness={0.6} roughness={0.4} />
          </mesh>
        )),
      )}

      {/* Door end (+x): two panels, seam, four lock bars with handles */}
      <group position={[C_LEN / 2 + 0.005, 0, 0]}>
        {[1, -1].map((s) => (
          <mesh key={`door-${s}`} position={[0, 0, (s * C_W) / 4]}>
            <boxGeometry args={[0.02, C_H - 0.1, C_W / 2 - 0.06]} />
            <meshStandardMaterial color={PANEL_LIGHT} metalness={0.4} roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0.012, 0, 0]}>
          <boxGeometry args={[0.01, C_H - 0.1, 0.02]} />
          <meshStandardMaterial color={STEEL_DARK} />
        </mesh>
        {[-0.38, -0.14, 0.14, 0.38].map((z) => (
          <group key={`bar-${z}`} position={[0.045, 0, z]}>
            <mesh rotation={[0, 0, 0]}>
              <cylinderGeometry args={[0.022, 0.022, C_H - 0.16, 12]} />
              <meshStandardMaterial color={STEEL} metalness={0.7} roughness={0.35} />
            </mesh>
            {/* handle */}
            <mesh position={[0.03, -0.12, z > 0 ? -0.05 : 0.05]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.014, 0.014, 0.16, 8]} />
              <meshStandardMaterial color={STEEL_DARK} metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        ))}
        {/* Brand stripe */}
        <mesh position={[0.012, C_H / 2 - 0.12, 0]}>
          <boxGeometry args={[0.012, 0.05, C_W - 0.2]} />
          <meshStandardMaterial color={ROSE} emissive={ROSE} emissiveIntensity={0.35} />
        </mesh>
      </group>

      {/* Faint edge glow so the silhouette reads on the dark backdrop */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(C_LEN + 0.02, C_H + 0.02, C_W + 0.02)]} />
        <lineBasicMaterial color={ROSE} transparent opacity={0.35} />
      </lineSegments>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Seal padlock: snaps shut every few seconds with a glow pulse        */
/* ------------------------------------------------------------------ */

function SealLock({ animate }: SceneProps) {
  const shackle = useRef<THREE.Mesh>(null);
  const body = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!shackle.current || !body.current || !halo.current) return;
    const t = state.clock.elapsedTime;
    const cycle = 5.5;
    const phase = animate ? (t % cycle) / cycle : 1;
    // Open for the first 12% of the cycle, then drop in over the next 10%.
    let open = 1;
    if (phase < 0.12) open = 1;
    else if (phase < 0.22) open = 1 - EASE_OUT((phase - 0.12) / 0.1);
    else open = 0;
    shackle.current.position.y = 0.13 + open * 0.09;

    // Glow pulse right after the click, then a gentle idle breath.
    const sinceClick = phase - 0.22;
    const click = sinceClick > 0 && sinceClick < 0.25 ? 1 - sinceClick / 0.25 : 0;
    const idle = 0.55 + Math.sin(t * 1.6) * 0.15;
    const mat = body.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = idle + click * 1.6;
    const haloMat = halo.current.material as THREE.MeshBasicMaterial;
    haloMat.opacity = 0.05 + click * 0.35;
    halo.current.scale.setScalar(1 + click * 0.9);
  });

  return (
    <group position={[C_LEN / 2 + 0.09, -0.05, 0]}>
      {/* body */}
      <mesh ref={body}>
        <boxGeometry args={[0.07, 0.17, 0.17]} />
        <meshStandardMaterial color={BRAND} emissive={BRAND} emissiveIntensity={0.6} metalness={0.3} roughness={0.35} />
      </mesh>
      {/* keyhole */}
      <mesh position={[0.037, -0.01, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 0.01, 12]} />
        <meshStandardMaterial color={DEEP} />
      </mesh>
      {/* shackle */}
      <mesh ref={shackle} position={[0, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.062, 0.016, 10, 24, Math.PI]} />
        <meshStandardMaterial color={ROSE} emissive={ROSE} emissiveIntensity={0.5} metalness={0.5} roughness={0.3} />
      </mesh>
      {/* halo */}
      <mesh ref={halo} position={[0.05, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[0.14, 0.2, 32]} />
        <meshBasicMaterial color={ROSE} transparent opacity={0.05} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 360° protection: orbit rings, sweeping tracker, pulsing dome         */
/* ------------------------------------------------------------------ */

const ORBIT_R = 1.85;
/** Overall size of the container composition (1 = original). */
const SCENE_SCALE = 0.82;
const ORBIT_TILT = Math.PI / 2.35;

interface Chip {
  icon: IconName;
  label: string;
  angle: number;
  radius: number;
  /** Plane the chip's ring lies in: the tilted main ring is XY, the vertical ring is XZ. */
  plane: "xy" | "xz";
}

const RING2_R = ORBIT_R - 0.25;

/** Chips on the tilted main ring. */
const MAIN_RING_CHIPS: { icon: IconName; label: string }[] = [
  { icon: "lock", label: "Sealed" },
  { icon: "shield", label: "Theft-proof" },
  { icon: "eye", label: "360° monitored" },
];

/** Chips on the vertical ring. */
const VERTICAL_RING_CHIPS: { icon: IconName; label: string }[] = [
  { icon: "pin", label: "GPS tracked" },
  { icon: "headset", label: "24/7 support" },
  { icon: "check", label: "Protected" },
];

function spaced(list: { icon: IconName; label: string }[], radius: number, plane: Chip["plane"], offset = 0): Chip[] {
  return list.map((c, i) => ({ ...c, radius, plane, angle: offset + (i / list.length) * Math.PI * 2 }));
}

const CHIPS = spaced(MAIN_RING_CHIPS, ORBIT_R, "xy");
const CHIPS_VERTICAL = spaced(VERTICAL_RING_CHIPS, RING2_R, "xz", Math.PI / 6);

/** Icon chip riding an orbit ring; fades and shrinks while it passes behind the container. */
function OrbitChip({ chip }: { chip: Chip }) {
  const el = useRef<HTMLDivElement>(null);
  const anchor = useRef<THREE.Group>(null);
  const world = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera }) => {
    if (!el.current || !anchor.current) return;
    anchor.current.getWorldPosition(world);
    // Depth relative to the camera: chips further away than the container centre are "behind".
    const depth = camera.position.distanceTo(world) - camera.position.length();
    const behind = THREE.MathUtils.clamp((depth + 0.2) / 1.6, 0, 1);
    el.current.style.opacity = String(1 - behind * 0.8);
    el.current.style.transform = `scale(${1 - behind * 0.35})`;
  });

  const x = Math.cos(chip.angle) * chip.radius;
  const y = Math.sin(chip.angle) * chip.radius;
  const position: [number, number, number] = chip.plane === "xy" ? [x, y, 0] : [x, 0, y];
  return (
    <group ref={anchor} position={position}>
      <Html center zIndexRange={[3, 0]} style={{ pointerEvents: "none" }}>
        <div
          ref={el}
          className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-rose/40 bg-[rgb(20_17_20/0.78)] py-1 pl-1 pr-2.5 text-[11px] font-medium leading-none text-fg shadow-[0_0_18px_-6px_rgb(165_28_48/0.7)] backdrop-blur-sm"
          style={{ transition: "opacity 120ms linear, transform 120ms linear" }}
        >
          <span className="inline-flex size-[18px] items-center justify-center rounded-full bg-brand/80 text-fg">
            <Icon name={chip.icon} size={11} />
          </span>
          {chip.label}
        </div>
      </Html>
    </group>
  );
}

function Protection({ animate }: SceneProps) {
  const orbit = useRef<THREE.Group>(null);
  const orbit2 = useRef<THREE.Group>(null);
  const sweep = useRef<THREE.Mesh>(null);
  const dome = useRef<THREE.Mesh>(null);
  const domeWire = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    // Spin about each ring's own axis so the chips, sweep and marker stay on their rings.
    if (orbit.current) orbit.current.rotation.z += delta * 0.28;
    if (orbit2.current) orbit2.current.rotation.y -= delta * 0.16;
    if (sweep.current) sweep.current.rotation.z -= delta * 1.1;
    if (dome.current) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.2);
      (dome.current.material as THREE.MeshPhysicalMaterial).opacity = 0.05 + pulse * 0.05;
      dome.current.scale.setScalar(1 + pulse * 0.02);
    }
    if (domeWire.current) {
      (domeWire.current.material as THREE.MeshBasicMaterial).opacity = 0.06 + 0.06 * (0.5 + 0.5 * Math.sin(t * 1.2 + 1));
      domeWire.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group>
      {/* Protection dome */}
      <mesh ref={dome}>
        <sphereGeometry args={[1.7, 48, 32]} />
        <meshPhysicalMaterial color={ROSE} transparent opacity={0.07} roughness={0.9} metalness={0} depthWrite={false} side={THREE.FrontSide} />
      </mesh>
      <mesh ref={domeWire}>
        <icosahedronGeometry args={[1.71, 2]} />
        <meshBasicMaterial color={ROSE} wireframe transparent opacity={0.08} depthWrite={false} />
      </mesh>

      {/* Primary 360° orbit ring with icon chips and a sweeping tracker */}
      <group ref={orbit} rotation={[ORBIT_TILT, 0, 0]}>
        <mesh>
          <torusGeometry args={[ORBIT_R, 0.009, 10, 128]} />
          <meshStandardMaterial color={BRAND} emissive={BRAND} emissiveIntensity={0.9} metalness={0.2} roughness={0.4} />
        </mesh>
        {/* Sweep: a bright arc that races around the ring */}
        <mesh ref={sweep}>
          <torusGeometry args={[ORBIT_R, 0.016, 10, 64, Math.PI / 3]} />
          <meshBasicMaterial color={ROSE} transparent opacity={0.85} />
        </mesh>
        {CHIPS.map((c) => (
          <OrbitChip key={c.label} chip={c} />
        ))}
      </group>

      {/* Secondary ring on another axis: "all round" coverage */}
      <group ref={orbit2} rotation={[0, 0, Math.PI / 2.6]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[RING2_R, 0.009, 10, 128]} />
          <meshBasicMaterial color={ROSE} transparent opacity={0.4} />
        </mesh>
        <mesh position={[RING2_R, 0, 0]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#ffffff" emissive={ROSE} emissiveIntensity={1.6} />
        </mesh>
        {CHIPS_VERTICAL.map((c) => (
          <OrbitChip key={c.label} chip={c} />
        ))}
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Composition                                                         */
/* ------------------------------------------------------------------ */

function ProtectedContainer({ animate }: SceneProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!animate || !group.current) return;
    const t = state.clock.elapsedTime;
    // Slow sway so the sealed door end stays in view, plus a gentle float.
    group.current.rotation.y = -0.55 + Math.sin(t * 0.22) * 0.32;
    group.current.position.y = 0.05 + Math.sin(t * 0.55) * 0.05;
    group.current.position.x = 0.45;
  });

  return (
    <group ref={group} position={[0.45, 0.05, 0]} rotation={[0.28, -0.55, 0]} scale={SCENE_SCALE}>
      <Container />
      <SealLock animate={animate} />
      <Protection animate={animate} />
    </group>
  );
}

/** Restrained route with nodes: origin → checkpoints → destination. Decorative only. */
function Route({ animate }: SceneProps) {
  const points = useMemo(
    () => [
      new THREE.Vector3(-3.8, -1.25, 0.9),
      new THREE.Vector3(-2.3, -1.15, -0.3),
      new THREE.Vector3(-0.4, -1.4, -1.5),
      new THREE.Vector3(1.9, -1.1, -1.1),
      new THREE.Vector3(3.6, -1.3, 0.7),
    ],
    [],
  );
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.4), [points]);
  const linePoints = useMemo(() => curve.getPoints(80), [curve]);
  const marker = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!animate || !marker.current) return;
    const p = (state.clock.elapsedTime * 0.05) % 1;
    marker.current.position.copy(curve.getPointAt(p));
  });

  return (
    <group>
      <Line points={linePoints} color={BRAND} lineWidth={1.5} transparent opacity={0.8} />
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i === 0 || i === points.length - 1 ? 0.07 : 0.045, 12, 12]} />
          <meshStandardMaterial color={ROSE} emissive={ROSE} emissiveIntensity={0.9} />
        </mesh>
      ))}
      <mesh ref={marker} position={points[0]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#ffffff" emissive={ROSE} emissiveIntensity={1.5} />
      </mesh>
    </group>
  );
}

/** Subtle tracking grid under the composition. */
function TrackingGrid() {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(14, 28, new THREE.Color(DEEP), new THREE.Color("#2a1d23"));
    const material = g.material as THREE.Material;
    material.transparent = true;
    material.opacity = 0.35;
    return g;
  }, []);
  return <primitive object={grid} position={[0, -1.6, 0]} />;
}

interface HeroSceneProps {
  /** When false the render loop is paused (off-screen, hidden tab). */
  active: boolean;
  /** When true, motion is disabled and a single frame is rendered. */
  reducedMotion: boolean;
}

export default function HeroScene({ active, reducedMotion }: HeroSceneProps) {
  const animate = active && !reducedMotion;
  const frameloop = !active ? "never" : reducedMotion ? "demand" : "always";

  return (
    <Canvas
      frameloop={frameloop}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.7, 6.6], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <fog attach="fog" args={["#0d0b0d", 8, 16]} />
      <ambientLight intensity={1.0} />
      <pointLight position={[3, 3, 3]} intensity={20} color={BRAND} distance={12} decay={2} />
      <pointLight position={[-3, 1.5, 2]} intensity={7} color={ROSE} distance={10} decay={2} />
      <directionalLight position={[-2, 4, 3]} intensity={1.5} color="#f7f3f5" />
      <ProtectedContainer animate={animate} />
      <Route animate={animate} />
      <TrackingGrid />
    </Canvas>
  );
}
