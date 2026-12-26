"use client";

import { useState } from "react";
import type { FloorPlanData } from "@/types/listing";
import { metresToFeet } from "@/lib/format";

interface Plan2DProps {
  plan: FloorPlanData;
  onSelectRoom?: (roomId: string) => void;
}

const SCALE = 56;
const PADDING = 24;

export function Plan2D({ plan, onSelectRoom }: Plan2DProps) {
  const [selectedId, setSelectedId] = useState<string>(plan.rooms[0]?.id ?? "");
  const selectedRoom = plan.rooms.find((r) => r.id === selectedId) ?? plan.rooms[0];

  const vbWidth = plan.unitWidthM * SCALE + PADDING * 2;
  const vbHeight = plan.unitDepthM * SCALE + PADDING * 2;

  function handleSelect(roomId: string) {
    setSelectedId(roomId);
    onSelectRoom?.(roomId);
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-4 sm:p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-serif text-2xl font-medium text-ink">
          2D floor plan (indicative)
        </h3>
        <span className="text-[13px] text-ink-muted">Tap a room to view dimensions</span>
      </div>

      <div className="mt-4 overflow-x-auto rounded-md border border-border bg-bg p-3">
        <svg
          viewBox={`0 0 ${vbWidth} ${vbHeight}`}
          className="mx-auto block h-auto w-full max-w-[680px]"
          role="img"
          aria-label={`Interactive 2D floor plan for ${plan.listingId}`}
        >
          <rect
            x={PADDING}
            y={PADDING}
            width={plan.unitWidthM * SCALE}
            height={plan.unitDepthM * SCALE}
            fill="#FFFFFF"
            stroke="#123B2E"
            strokeWidth={3}
          />

          {plan.rooms.map((room) => {
            const x = PADDING + room.x * SCALE;
            const y = PADDING + room.z * SCALE;
            const w = room.width * SCALE;
            const h = room.depth * SCALE;
            const active = room.id === selectedRoom?.id;
            const fontSize = Math.max(11, Math.min(13, Math.min(w, h) / 7));

            return (
              <g
                key={room.id}
                role="button"
                tabIndex={0}
                aria-label={`${room.label}, ${room.width}m by ${room.depth}m`}
                aria-pressed={active}
                onClick={() => handleSelect(room.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(room.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill={active ? "#D9E4DE" : room.floorColor}
                  stroke={active ? "#123B2E" : "#857D70"}
                  strokeWidth={active ? 2.5 : 1.5}
                />
                <text
                  x={x + w / 2}
                  y={y + h / 2 - 4}
                  textAnchor="middle"
                  fontSize={fontSize}
                  fontWeight={600}
                  fill="#1B1A17"
                >
                  {room.label}
                </text>
                <text
                  x={x + w / 2}
                  y={y + h / 2 + fontSize + 1}
                  textAnchor="middle"
                  fontSize={Math.max(10, fontSize - 1)}
                  fill="#555048"
                >
                  {room.width.toFixed(1)}×{room.depth.toFixed(1)} m
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {selectedRoom && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border-strong bg-surface-muted px-4 py-3">
          <div>
            <p className="text-base font-medium text-ink">{selectedRoom.label}</p>
            <p className="mt-0.5 tabular-nums text-[13px] text-ink-muted">
              {selectedRoom.width.toFixed(1)} m × {selectedRoom.depth.toFixed(1)} m (
              {metresToFeet(selectedRoom.width)} ft × {metresToFeet(selectedRoom.depth)} ft)
            </p>
          </div>
          {selectedRoom.tourRoomId && (
            <a
              href="#tour-360"
              className="inline-flex min-h-[44px] items-center rounded-md bg-deep px-3.5 text-[13px] font-medium text-cream-on-deep transition-colors hover:bg-brass hover:text-deep"
            >
              View 360° tour below
            </a>
          )}
        </div>
      )}

      <p className="mt-3 text-[13px] text-ink-muted">{plan.notes}</p>
    </div>
  );
}
