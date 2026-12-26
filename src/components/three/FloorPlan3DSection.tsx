"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Compass, Eye, Layers, Moon, RotateCcw, Sun } from "lucide-react";
import type { FloorPlanData } from "@/types/listing";
import { metresToFeet } from "@/lib/format";
import { detectDeviceCapability } from "@/lib/webgl";
import { Plan2D } from "@/components/listings/Plan2D";

const FloorPlan3DCanvas = dynamic(() => import("./FloorPlan3DCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] items-center justify-center rounded-md border border-deep bg-deep text-base text-cream-on-deep sm:h-[440px]">
      Loading 3D floor plan…
    </div>
  ),
});

interface FloorPlan3DSectionProps {
  plan: FloorPlanData;
  hasTour: boolean;
  onOpenTourRoom?: (tourRoomId: string) => void;
}

export function FloorPlan3DSection({
  plan,
  hasTour,
  onOpenTourRoom,
}: FloorPlan3DSectionProps) {
  const [started, setStarted] = useState(false);
  const [simpleView, setSimpleView] = useState(false);
  const [fallbackReason, setFallbackReason] = useState<string | undefined>();
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [resetCounter, setResetCounter] = useState(0);
  const [lightingMode, setLightingMode] = useState<"day" | "evening">("day");

  const selectedRoom = selectedRoomId
    ? plan.rooms.find((r) => r.id === selectedRoomId)
    : undefined;

  function handleStart() {
    const cap = detectDeviceCapability();
    setReducedMotion(cap.reducedMotion);
    if (cap.shouldUseFallbackByDefault) {
      setSimpleView(true);
      setFallbackReason(cap.reason);
    } else {
      setSimpleView(false);
      setFallbackReason(undefined);
    }
    setStarted(true);
  }

  function handleResetView() {
    setSelectedRoomId(null);
    setResetCounter((c) => c + 1);
  }

  return (
    <section
      id="plan-3d"
      aria-label="Interactive 3D floor plan"
      className="rounded-lg border border-border bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            Lightweight 3D floor plan (sample)
          </h2>
          <p className="mt-0.5 text-[13px] text-ink-muted">
            Procedural geometry from JSON dimensions · minimal block furniture
          </p>
        </div>

        {started && !simpleView && (
          <div className="flex flex-wrap gap-2">
            <div className="inline-flex rounded-md border border-deep p-0.5" role="group" aria-label="Floor plan lighting">
              <button
                type="button"
                aria-pressed={lightingMode === "day"}
                onClick={() => setLightingMode("day")}
                className={`inline-flex min-h-[40px] items-center gap-1 rounded-sm px-2.5 text-[13px] font-medium transition-colors ${
                  lightingMode === "day"
                    ? "bg-deep text-cream-on-deep"
                    : "text-deep hover:bg-surface-muted"
                }`}
              >
                <Sun className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Day</span>
              </button>
              <button
                type="button"
                aria-pressed={lightingMode === "evening"}
                onClick={() => setLightingMode("evening")}
                className={`inline-flex min-h-[40px] items-center gap-1 rounded-sm px-2.5 text-[13px] font-medium transition-colors ${
                  lightingMode === "evening"
                    ? "bg-deep text-cream-on-deep"
                    : "text-deep hover:bg-surface-muted"
                }`}
              >
                <Moon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Evening</span>
              </button>
            </div>
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-deep bg-surface px-3 text-[13px] font-medium text-deep transition-colors hover:bg-surface-muted"
            >
              <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Reset view</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSimpleView(true);
                setFallbackReason("Switched to simple 2D plan view.");
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-deep bg-deep px-3 text-[13px] font-medium text-cream-on-deep transition-colors hover:bg-brass hover:text-deep"
            >
              <Eye className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Switch to simple view</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-4">
        {!started ? (
          <div className="surface-deep flex flex-col items-center justify-center rounded-md border border-brass bg-deep px-6 py-12 text-center text-cream-on-deep">
            <Layers className="h-9 w-9 text-brass" strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-3 font-serif text-2xl font-medium text-cream-on-deep">
              Explore the 3BHK layout in 3D
            </p>
            <p className="mt-2 max-w-[48ch] text-base text-cream-on-deep">
              Built in code with zero external model downloads. Tap any room to
              focus it, check its size, and jump straight to its 360° view.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-brass px-5 text-base font-medium text-deep transition-colors hover:bg-brass-hover"
              >
                View in 3D
              </button>
              <button
                type="button"
                onClick={() => {
                  setStarted(true);
                  setSimpleView(true);
                  setFallbackReason("Viewing 2D plan (no WebGL required).");
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-cream-on-deep bg-deep px-4 text-base font-medium text-cream-on-deep transition-colors hover:bg-surface hover:text-deep"
              >
                Simple 2D view
              </button>
            </div>
          </div>
        ) : simpleView ? (
          <div className="space-y-3">
            {fallbackReason && (
              <p className="rounded-md border border-border-strong bg-surface-muted px-3.5 py-2 text-[13px] text-ink">
                {fallbackReason}
              </p>
            )}
            <Plan2D plan={plan} />
            <button
              type="button"
              onClick={handleStart}
              className="min-h-[44px] rounded-md border border-deep bg-surface px-4 text-sm font-medium text-deep transition-colors hover:bg-surface-muted"
            >
              Try interactive 3D
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <FloorPlan3DCanvas
              plan={plan}
              selectedRoomId={selectedRoomId}
              resetCounter={resetCounter}
              reducedMotion={reducedMotion}
              lightingMode={lightingMode}
              onSelectRoom={(id) => setSelectedRoomId(id)}
            />

            <div className="flex flex-wrap gap-2" role="group" aria-label="Focus room in 3D">
              {plan.rooms.map((room) => {
                const active = room.id === selectedRoomId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`min-h-[44px] rounded-md border px-3 text-[13px] font-medium transition-colors ${
                      active
                        ? "border-brass bg-brass text-deep"
                        : "border-deep bg-deep text-cream-on-deep hover:bg-brass hover:text-deep"
                    }`}
                  >
                    {room.label}
                  </button>
                );
              })}
            </div>

            {selectedRoom ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-deep bg-surface-muted px-4 py-3">
                <div>
                  <p className="text-base font-medium text-ink">
                    {selectedRoom.label}
                  </p>
                  <p className="mt-0.5 tabular-nums text-[13px] text-ink-muted">
                    {selectedRoom.width.toFixed(1)} m × {selectedRoom.depth.toFixed(1)} m (
                    {metresToFeet(selectedRoom.width)} ft ×{" "}
                    {metresToFeet(selectedRoom.depth)} ft)
                  </p>
                </div>

                {hasTour && selectedRoom.tourRoomId && onOpenTourRoom && (
                  <button
                    type="button"
                    onClick={() => onOpenTourRoom(selectedRoom.tourRoomId!)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brass px-4 text-sm font-medium text-deep transition-colors hover:bg-brass-hover"
                  >
                    <Compass className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Open 360° view</span>
                  </button>
                )}
              </div>
            ) : (
              <p className="text-[13px] text-ink-muted">
                Drag to rotate, pinch or scroll to zoom. Tap any room label or button to focus it and inspect its size.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
