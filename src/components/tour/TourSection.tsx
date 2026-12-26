"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Compass, Eye } from "lucide-react";
import type { TourData } from "@/types/listing";
import { detectDeviceCapability } from "@/lib/webgl";
import { TourFallback } from "./TourFallback";

const PanoramaCanvas = dynamic(() => import("./PanoramaCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] items-center justify-center rounded-md border border-deep bg-deep text-base text-cream-on-deep sm:h-[420px]">
      Loading 360° viewer…
    </div>
  ),
});

interface TourSectionProps {
  tour: TourData;
  controlledRoomId?: string;
  onRoomChange?: (roomId: string) => void;
}

export function TourSection({
  tour,
  controlledRoomId,
  onRoomChange,
}: TourSectionProps) {
  const [started, setStarted] = useState(false);
  const [simpleView, setSimpleView] = useState(false);
  const [fallbackReason, setFallbackReason] = useState<string | undefined>();
  const [reducedMotion, setReducedMotion] = useState(false);
  const [internalRoomId, setInternalRoomId] = useState(tour.initialRoomId);

  const activeRoomId = controlledRoomId ?? internalRoomId;
  const activeRoom =
    tour.rooms.find((r) => r.id === activeRoomId) ?? tour.rooms[0];

  function selectRoom(roomId: string) {
    setInternalRoomId(roomId);
    onRoomChange?.(roomId);
  }

  useEffect(() => {
    if (controlledRoomId && controlledRoomId !== internalRoomId) {
      setInternalRoomId(controlledRoomId);
      if (!started && !simpleView) {
        setStarted(true);
      }
    }
  }, [controlledRoomId, internalRoomId, started, simpleView]);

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

  function handleForceInteractive() {
    const cap = detectDeviceCapability();
    if (!cap.webglSupported) {
      setFallbackReason("WebGL is unavailable on this browser or device.");
      return;
    }
    setReducedMotion(cap.reducedMotion);
    setSimpleView(false);
    setFallbackReason(undefined);
    setStarted(true);
  }

  return (
    <section
      id="tour-360"
      aria-label="360 degree room tour"
      className="rounded-lg border border-border bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            360° room tour (sample)
          </h2>
          <p className="mt-0.5 text-[13px] text-ink-muted">
            CC0 placeholder panoramas stored locally · 4 linked rooms with hotspots
          </p>
        </div>

        {started && !simpleView && (
          <button
            type="button"
            onClick={() => {
              setSimpleView(true);
              setFallbackReason("Switched to simple flat preview.");
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-deep bg-deep px-3.5 text-[13px] font-medium text-cream-on-deep transition-colors hover:bg-brass hover:text-deep"
          >
            <Eye className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Switch to simple view</span>
          </button>
        )}
      </div>

      <div className="mt-4">
        {!started ? (
          <div className="surface-deep flex flex-col items-center justify-center rounded-md border border-brass bg-deep px-6 py-12 text-center text-cream-on-deep">
            <Compass className="h-9 w-9 text-brass" strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-3 font-serif text-2xl font-medium text-cream-on-deep">
              Interactive 4-room tour
            </p>
            <p className="mt-2 max-w-[48ch] text-base text-cream-on-deep">
              Loads only when you click below (~1 MB total for all 4 rooms on demand)
              so the page stays fast on mobile data.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-brass px-5 text-base font-medium text-deep transition-colors hover:bg-brass-hover"
              >
                Start 360° tour
              </button>
              <button
                type="button"
                onClick={() => {
                  setStarted(true);
                  setSimpleView(true);
                  setFallbackReason("Viewing flat room previews (no WebGL required).");
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-cream-on-deep bg-deep px-4 text-base font-medium text-cream-on-deep transition-colors hover:bg-surface hover:text-deep"
              >
                Simple view
              </button>
            </div>
          </div>
        ) : simpleView ? (
          <TourFallback
            tour={tour}
            activeRoomId={activeRoomId}
            onSelectRoom={selectRoom}
            reason={fallbackReason}
            onTryInteractive={handleForceInteractive}
          />
        ) : (
          <div className="space-y-3">
            <div className="relative">
              <PanoramaCanvas
                tour={tour}
                activeRoomId={activeRoomId}
                reducedMotion={reducedMotion}
                onRoomChange={selectRoom}
                onError={(msg) => {
                  setSimpleView(true);
                  setFallbackReason(msg);
                }}
              />
              {activeRoom && (
                <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-md border border-brass bg-deep px-3 py-1 text-[13px] font-medium text-cream-on-deep">
                  {activeRoom.name}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Switch 360 tour room">
                {tour.rooms.map((room) => {
                  const active = room.id === activeRoomId;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectRoom(room.id)}
                      className={`min-h-[44px] rounded-md border px-3.5 text-sm font-medium transition-colors ${
                        active
                          ? "border-brass bg-brass text-deep"
                          : "border-deep bg-deep text-cream-on-deep hover:bg-brass hover:text-deep"
                      }`}
                    >
                      {room.name}
                    </button>
                  );
                })}
              </div>
              <p className="text-[13px] text-ink-muted">
                On touch devices, use two fingers to pan inside the tour.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
