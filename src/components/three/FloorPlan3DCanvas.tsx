"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import type { FloorPlanData, FurnitureSpec, RoomSpec } from "@/types/listing";

interface FloorPlan3DCanvasProps {
  plan: FloorPlanData;
  selectedRoomId: string | null;
  resetCounter: number;
  reducedMotion: boolean;
  lightingMode: "day" | "evening";
  onSelectRoom: (roomId: string) => void;
}

const FURNITURE_COLOR: Record<FurnitureSpec["type"], string> = {
  sofa: "#123B2E",
  "coffee-table": "#7A5A12",
  "dining-table": "#7A5A12",
  "bed-double": "#123B2E",
  "bed-single": "#123B2E",
  wardrobe: "#857D70",
  counter: "#555048",
  planter: "#1F6E4A",
};

function FurnitureBlock({
  item,
  offsetX,
  offsetZ,
}: {
  item: FurnitureSpec;
  offsetX: number;
  offsetZ: number;
}) {
  const height = item.height ?? 0.6;
  const color = FURNITURE_COLOR[item.type];

  return (
    <mesh
      position={[item.x - offsetX, height / 2 + 0.04, item.z - offsetZ]}
    >
      <boxGeometry args={[item.w, height, item.d]} />
      <meshStandardMaterial color={color} roughness={0.85} metalness={0.05} />
    </mesh>
  );
}

function RoomMesh({
  room,
  wallHeight,
  wallThickness,
  offsetX,
  offsetZ,
  selected,
  onSelect,
}: {
  room: RoomSpec;
  wallHeight: number;
  wallThickness: number;
  offsetX: number;
  offsetZ: number;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const cx = room.x + room.width / 2 - offsetX;
  const cz = room.z + room.depth / 2 - offsetZ;
  const floorColor = selected ? "#D9E4DE" : room.floorColor;
  const wallColor = selected ? "#D4AF5A" : "#E5DFD3";

  // Show low architectural cut-away walls so interior stays clearly visible.
  const h = Math.min(wallHeight * 0.42, 1.2);
  const t = wallThickness;

  return (
    <group>
      {/* Floor slab */}
      <mesh
        position={[cx, 0.02, cz]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(room.id);
        }}
      >
        <boxGeometry args={[room.width - 0.03, 0.04, room.depth - 0.03]} />
        <meshStandardMaterial color={floorColor} roughness={0.95} />
      </mesh>

      {/* Low perimeter room walls */}
      <mesh position={[cx, h / 2 + 0.04, cz - room.depth / 2 + t / 2]}>
        <boxGeometry args={[room.width, h, t]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      <mesh position={[cx, h / 2 + 0.04, cz + room.depth / 2 - t / 2]}>
        <boxGeometry args={[room.width, h, t]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      <mesh position={[cx - room.width / 2 + t / 2, h / 2 + 0.04, cz]}>
        <boxGeometry args={[t, h, room.depth]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      <mesh position={[cx + room.width / 2 - t / 2, h / 2 + 0.04, cz]}>
        <boxGeometry args={[t, h, room.depth]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>

      {/* Minimal block furniture */}
      {room.furniture.map((item, idx) => (
        <FurnitureBlock
          key={`${room.id}-f-${idx}`}
          item={item}
          offsetX={offsetX}
          offsetZ={offsetZ}
        />
      ))}

      {/* Solid deep-green room label chip */}
      <Html
        position={[cx, h + 0.45, cz]}
        center
        distanceFactor={16}
        style={{ pointerEvents: "auto" }}
      >
        <button
          type="button"
          onClick={() => onSelect(room.id)}
          className={`whitespace-nowrap rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
            selected
              ? "border-[#123B2E] bg-[#D4AF5A] text-[#123B2E]"
              : "border-[#D4AF5A] bg-[#123B2E] text-[#F6F1E4] hover:bg-[#D4AF5A] hover:text-[#123B2E]"
          }`}
        >
          {room.label}
        </button>
      </Html>
    </group>
  );
}

function CameraController({
  plan,
  selectedRoomId,
  resetCounter,
  reducedMotion,
}: {
  plan: FloorPlanData;
  selectedRoomId: string | null;
  resetCounter: number;
  reducedMotion: boolean;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const defaultPos = useMemo(() => new THREE.Vector3(0, 12.5, 11.5), []);
  const defaultTarget = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  const targetPos = useRef(defaultPos.clone());
  const targetLook = useRef(defaultTarget.clone());
  const animating = useRef(false);

  const offsetX = plan.unitWidthM / 2;
  const offsetZ = plan.unitDepthM / 2;

  useEffect(() => {
    const room = selectedRoomId
      ? plan.rooms.find((r) => r.id === selectedRoomId)
      : undefined;

    if (room) {
      const rx = room.x + room.width / 2 - offsetX;
      const rz = room.z + room.depth / 2 - offsetZ;
      targetLook.current.set(rx, 0.2, rz);
      targetPos.current.set(rx + 1.8, 6.2, rz + 5.8);
    } else {
      targetLook.current.copy(defaultTarget);
      targetPos.current.copy(defaultPos);
    }

    if (reducedMotion) {
      camera.position.copy(targetPos.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(targetLook.current);
        controlsRef.current.update();
      }
      animating.current = false;
    } else {
      animating.current = true;
    }
  }, [selectedRoomId, resetCounter, plan.rooms, offsetX, offsetZ, defaultPos, defaultTarget, camera, reducedMotion]);

  useFrame((_, delta) => {
    if (!animating.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 5.5);
    camera.position.lerp(targetPos.current, step);
    controlsRef.current.target.lerp(targetLook.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetPos.current) < 0.05 &&
      controlsRef.current.target.distanceTo(targetLook.current) < 0.05
    ) {
      animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!reducedMotion}
      dampingFactor={0.08}
      minDistance={4}
      maxDistance={24}
      maxPolarAngle={Math.PI / 2.25}
      minPolarAngle={0.25}
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}

export default function FloorPlan3DCanvas({
  plan,
  selectedRoomId,
  resetCounter,
  reducedMotion,
  lightingMode,
  onSelectRoom,
}: FloorPlan3DCanvasProps) {
  const offsetX = plan.unitWidthM / 2;
  const offsetZ = plan.unitDepthM / 2;
  const isEvening = lightingMode === "evening";

  return (
    <div
      style={{ touchAction: "pan-y" }}
      className="h-[360px] w-full overflow-hidden rounded-md border border-deep bg-surface-muted sm:h-[440px]"
      aria-label="Interactive 3D floor plan canvas"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 12.5, 11.5], fov: 40, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: "default" }}
      >
        <color attach="background" args={[isEvening ? "#10231C" : "#F0EBDF"]} />
        <ambientLight intensity={isEvening ? 0.5 : 0.85} />
        <directionalLight
          position={[8, 14, 10]}
          intensity={isEvening ? 0.65 : 0.9}
          color={isEvening ? "#EBD8AE" : "#FFF9EE"}
        />

        {/* Base plinth */}
        <mesh position={[0, -0.06, 0]}>
          <boxGeometry args={[plan.unitWidthM + 0.5, 0.12, plan.unitDepthM + 0.5]} />
          <meshStandardMaterial color="#D8D1C5" roughness={0.95} />
        </mesh>

        {plan.rooms.map((room) => (
          <RoomMesh
            key={room.id}
            room={room}
            wallHeight={plan.wallHeightM}
            wallThickness={plan.wallThicknessM}
            offsetX={offsetX}
            offsetZ={offsetZ}
            selected={room.id === selectedRoomId}
            onSelect={onSelectRoom}
          />
        ))}

        <CameraController
          plan={plan}
          selectedRoomId={selectedRoomId}
          resetCounter={resetCounter}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
