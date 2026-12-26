"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";

export type LightingMode = "day" | "evening";

interface Tower3DCanvasProps {
  mode: LightingMode;
  resetCounter: number;
  reducedMotion: boolean;
}

const FLOORS = 14;
const FLOOR_HEIGHT = 0.62;
const TOWER_W = 5.4;
const TOWER_D = 4.0;

function TowerGeometry({ mode }: { mode: LightingMode }) {
  const slabRef = useRef<THREE.InstancedMesh | null>(null);
  const windowRef = useRef<THREE.InstancedMesh | null>(null);
  const balconyRef = useRef<THREE.InstancedMesh | null>(null);

  const totalHeight = FLOORS * FLOOR_HEIGHT;
  const podiumHeight = 1.1;

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (slabRef.current) {
      for (let i = 0; i <= FLOORS; i++) {
        dummy.position.set(0, podiumHeight + i * FLOOR_HEIGHT, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        slabRef.current.setMatrixAt(i, dummy.matrix);
      }
      slabRef.current.instanceMatrix.needsUpdate = true;
    }

    if (windowRef.current) {
      let idx = 0;
      for (let f = 0; f < FLOORS; f++) {
        const y = podiumHeight + f * FLOOR_HEIGHT + FLOOR_HEIGHT * 0.5;
        // Front & back window bands
        for (const zSign of [-1, 1]) {
          dummy.position.set(0, y, zSign * (TOWER_D / 2 + 0.02));
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(TOWER_W - 0.5, FLOOR_HEIGHT * 0.48, 0.06);
          dummy.updateMatrix();
          windowRef.current.setMatrixAt(idx++, dummy.matrix);
        }
        // Left & right window bands
        for (const xSign of [-1, 1]) {
          dummy.position.set(xSign * (TOWER_W / 2 + 0.02), y, 0);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(0.06, FLOOR_HEIGHT * 0.48, TOWER_D - 0.5);
          dummy.updateMatrix();
          windowRef.current.setMatrixAt(idx++, dummy.matrix);
        }
      }
      windowRef.current.instanceMatrix.needsUpdate = true;
    }

    if (balconyRef.current) {
      let idx = 0;
      for (let f = 1; f < FLOORS; f++) {
        const y = podiumHeight + f * FLOOR_HEIGHT + 0.14;
        for (const xOffset of [-1.45, 1.45]) {
          dummy.position.set(xOffset, y, TOWER_D / 2 + 0.28);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1.6, 0.26, 0.52);
          dummy.updateMatrix();
          balconyRef.current.setMatrixAt(idx++, dummy.matrix);
        }
      }
      balconyRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [dummy]);

  const isEvening = mode === "evening";
  const bodyColor = isEvening ? "#273A34" : "#EAE4D8";
  const slabColor = isEvening ? "#31433D" : "#D8D1C5";
  const podiumColor = isEvening ? "#0D2A21" : "#123B2E";
  const windowColor = isEvening ? "#E6C775" : "#4E6A60";
  const balconyColor = isEvening ? "#B8984C" : "#D4AF5A";

  return (
    <group>
      {/* Ground plinth */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[12, 0.16, 10]} />
        <meshStandardMaterial color={isEvening ? "#1A2622" : "#D8D1C5"} roughness={0.95} />
      </mesh>

      {/* Podium */}
      <mesh position={[0, podiumHeight / 2, 0]}>
        <boxGeometry args={[TOWER_W + 1.4, podiumHeight, TOWER_D + 1.4]} />
        <meshStandardMaterial color={podiumColor} roughness={0.85} />
      </mesh>

      {/* Core tower body */}
      <mesh position={[0, podiumHeight + totalHeight / 2, 0]}>
        <boxGeometry args={[TOWER_W, totalHeight, TOWER_D]} />
        <meshStandardMaterial color={bodyColor} roughness={0.9} />
      </mesh>

      {/* Rooftop crown */}
      <mesh position={[0, podiumHeight + totalHeight + 0.25, 0]}>
        <boxGeometry args={[TOWER_W + 0.3, 0.5, TOWER_D + 0.3]} />
        <meshStandardMaterial color={podiumColor} roughness={0.85} />
      </mesh>

      {/* Vertical brass architectural fins */}
      {[-2.35, 0, 2.35].map((x) => (
        <mesh key={`fin-${x}`} position={[x, podiumHeight + totalHeight / 2, TOWER_D / 2 + 0.08]}>
          <boxGeometry args={[0.14, totalHeight + 0.4, 0.22]} />
          <meshStandardMaterial color="#D4AF5A" roughness={0.55} metalness={0.25} />
        </mesh>
      ))}

      {/* Instanced floor slabs */}
      <instancedMesh ref={slabRef} args={[undefined, undefined, FLOORS + 1]}>
        <boxGeometry args={[TOWER_W + 0.24, 0.09, TOWER_D + 0.24]} />
        <meshStandardMaterial color={slabColor} roughness={0.9} />
      </instancedMesh>

      {/* Instanced window bands (flat warm color in evening, no bloom/glow) */}
      <instancedMesh ref={windowRef} args={[undefined, undefined, FLOORS * 4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={windowColor}
          emissive={isEvening ? "#D4AF5A" : "#000000"}
          emissiveIntensity={isEvening ? 0.55 : 0}
          roughness={0.4}
        />
      </instancedMesh>

      {/* Instanced front balconies */}
      <instancedMesh ref={balconyRef} args={[undefined, undefined, (FLOORS - 1) * 2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={balconyColor} roughness={0.65} metalness={0.15} />
      </instancedMesh>
    </group>
  );
}

function TowerControls({
  resetCounter,
  reducedMotion,
}: {
  resetCounter: number;
  reducedMotion: boolean;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.object.position.set(9.5, 8.2, 12.5);
    controls.target.set(0, 5.0, 0);
    controls.update();
  }, [resetCounter]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!reducedMotion}
      dampingFactor={0.08}
      enablePan={false}
      minDistance={9}
      maxDistance={26}
      minPolarAngle={0.35}
      maxPolarAngle={Math.PI / 2.08}
      target={[0, 5.0, 0]}
    />
  );
}

export default function Tower3DCanvas({
  mode,
  resetCounter,
  reducedMotion,
}: Tower3DCanvasProps) {
  const isEvening = mode === "evening";

  return (
    <div
      style={{ touchAction: "pan-y" }}
      className="h-[360px] w-full overflow-hidden rounded-md border border-deep bg-surface-muted sm:h-[440px]"
      aria-label="Interactive 3D apartment tower exterior"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [9.5, 8.2, 12.5], fov: 38, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: "default" }}
      >
        <color attach="background" args={[isEvening ? "#0E1F19" : "#F0EBDF"]} />
        <ambientLight intensity={isEvening ? 0.45 : 0.85} />
        <directionalLight
          position={[10, 16, 12]}
          intensity={isEvening ? 0.55 : 0.95}
          color={isEvening ? "#EBD8AE" : "#FFF9EE"}
        />
        <directionalLight
          position={[-8, 6, -8]}
          intensity={isEvening ? 0.25 : 0.3}
          color="#D9E4DE"
        />

        <TowerGeometry mode={mode} />
        <TowerControls resetCounter={resetCounter} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
