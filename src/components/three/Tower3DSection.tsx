"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Building2, Eye, Moon, RotateCcw, Sun } from "lucide-react";
import { detectDeviceCapability } from "@/lib/webgl";
import type { LightingMode } from "./Tower3DCanvas";

const Tower3DCanvas = dynamic(() => import("./Tower3DCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] items-center justify-center rounded-md border border-deep bg-deep text-base text-cream-on-deep sm:h-[440px]">
      Loading 3D tower exterior…
    </div>
  ),
});

function TowerSimpleFallback({ mode }: { mode: LightingMode }) {
  const isEvening = mode === "evening";
  const bg = isEvening ? "#0E1F19" : "#F0EBDF";
  const body = isEvening ? "#273A34" : "#EAE4D8";
  const win = isEvening ? "#E6C775" : "#4E6A60";

  return (
    <div className="overflow-hidden rounded-md border border-deep">
      <svg
        viewBox="0 0 640 360"
        className="block h-auto w-full"
        role="img"
        aria-label="Simple 2D elevation of Sample Heights tower"
      >
        <rect width="640" height="360" fill={bg} />
        <rect x="190" y="290" width="260" height="44" fill="#123B2E" />
        <rect x="220" y="56" width="200" height="234" fill={body} stroke="#123B2E" strokeWidth="2" />
        <rect x="210" y="42" width="220" height="16" fill="#123B2E" />
        <rect x="250" y="56" width="6" height="234" fill="#D4AF5A" />
        <rect x="317" y="56" width="6" height="234" fill="#D4AF5A" />
        <rect x="384" y="56" width="6" height="234" fill="#D4AF5A" />
        {Array.from({ length: 10 }).map((_, idx) => (
          <rect
            key={idx}
            x="232"
            y={70 + idx * 21}
            width="176"
            height="10"
            fill={win}
          />
        ))}
        <rect x="0" y="334" width="640" height="26" fill={isEvening ? "#1A2622" : "#D8D1C5"} />
      </svg>
    </div>
  );
}

export function Tower3DSection() {
  const [started, setStarted] = useState(false);
  const [simpleView, setSimpleView] = useState(false);
  const [fallbackReason, setFallbackReason] = useState<string | undefined>();
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mode, setMode] = useState<LightingMode>("day");
  const [resetCounter, setResetCounter] = useState(0);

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

  return (
    <section
      id="tower-3d"
      aria-label="3D apartment tower exterior"
      className="border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-brass-text">
              Optional exterior preview · Sample Heights
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-ink sm:text-4xl">
              3D tower massing (sample)
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-ink-muted">
              Procedural 14-storey exterior built with instanced geometry and zero
              external models. Rotate, zoom, or toggle between day and evening.
            </p>
          </div>

          {started && (
            <div className="flex flex-wrap gap-2">
              <div className="inline-flex rounded-md border border-deep p-0.5" role="group" aria-label="Lighting mode">
                <button
                  type="button"
                  aria-pressed={mode === "day"}
                  onClick={() => setMode("day")}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-3 text-[13px] font-medium transition-colors ${
                    mode === "day"
                      ? "bg-deep text-cream-on-deep"
                      : "text-deep hover:bg-surface-muted"
                  }`}
                >
                  <Sun className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Day</span>
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "evening"}
                  onClick={() => setMode("evening")}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-3 text-[13px] font-medium transition-colors ${
                    mode === "evening"
                      ? "bg-deep text-cream-on-deep"
                      : "text-deep hover:bg-surface-muted"
                  }`}
                >
                  <Moon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Evening</span>
                </button>
              </div>

              {!simpleView && (
                <>
                  <button
                    type="button"
                    onClick={() => setResetCounter((c) => c + 1)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-deep bg-surface px-3 text-[13px] font-medium text-deep transition-colors hover:bg-surface-muted"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Reset view</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSimpleView(true);
                      setFallbackReason("Switched to simple 2D elevation view.");
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-deep bg-deep px-3 text-[13px] font-medium text-cream-on-deep transition-colors hover:bg-brass hover:text-deep"
                  >
                    <Eye className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Switch to simple view</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        <div className="mt-6">
          {!started ? (
            <div className="surface-deep flex flex-col items-center justify-center rounded-lg border border-brass bg-deep px-6 py-12 text-center text-cream-on-deep">
              <Building2 className="h-9 w-9 text-brass" strokeWidth={1.5} aria-hidden="true" />
              <p className="mt-3 font-serif text-2xl font-medium text-cream-on-deep">
                Inspect the Sample Heights tower
              </p>
              <p className="mt-2 max-w-[48ch] text-base text-cream-on-deep">
                Loads only on click to keep the home page fast on mid-range phones.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-brass px-5 text-base font-medium text-deep transition-colors hover:bg-brass-hover"
                >
                  View tower in 3D
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStarted(true);
                    setSimpleView(true);
                    setFallbackReason("Viewing 2D elevation (no WebGL required).");
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-cream-on-deep bg-deep px-4 text-base font-medium text-cream-on-deep transition-colors hover:bg-surface hover:text-deep"
                >
                  Simple view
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
              <TowerSimpleFallback mode={mode} />
              <button
                type="button"
                onClick={handleStart}
                className="min-h-[44px] rounded-md border border-deep bg-surface px-4 text-sm font-medium text-deep transition-colors hover:bg-surface-muted"
              >
                Try interactive 3D
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <Tower3DCanvas
                mode={mode}
                resetCounter={resetCounter}
                reducedMotion={reducedMotion}
              />
              <p className="text-[13px] text-ink-muted">
                Drag to rotate, pinch or scroll to zoom. Flat architectural colors — no bloom or glow effects.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
