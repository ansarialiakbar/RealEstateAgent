"use client";

import { useEffect, useRef } from "react";
import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { VirtualTourPlugin } from "@photo-sphere-viewer/virtual-tour-plugin";
import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";
import "@photo-sphere-viewer/virtual-tour-plugin/index.css";
import type { TourData } from "@/types/listing";

interface PanoramaCanvasProps {
  tour: TourData;
  activeRoomId: string;
  reducedMotion: boolean;
  onRoomChange: (roomId: string) => void;
  onError: (message: string) => void;
}

export default function PanoramaCanvas({
  tour,
  activeRoomId,
  reducedMotion,
  onRoomChange,
  onError,
}: PanoramaCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const tourPluginRef = useRef<VirtualTourPlugin | null>(null);
  const onRoomChangeRef = useRef(onRoomChange);
  onRoomChangeRef.current = onRoomChange;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    try {
      const nodes = tour.rooms.map((room) => ({
        id: room.id,
        name: room.name,
        panorama: room.panoramaUrl,
        defaultYaw: room.yaw,
        defaultPitch: room.pitch,
        links: room.hotspots.map((hotspot) => ({
          nodeId: hotspot.targetRoomId,
          name: hotspot.label,
          position: { yaw: hotspot.yaw, pitch: hotspot.pitch },
        })),
      }));

      const viewer = new Viewer({
        container,
        defaultZoomLvl: 40,
        moveSpeed: 1,
        touchmoveTwoFingers: true,
        mousewheelCtrlKey: true,
        navbar: ["zoom", "move", "caption", "fullscreen"],
        loadingTxt: "Loading room panorama…",
        plugins: [
          [MarkersPlugin, {}],
          [
            VirtualTourPlugin,
            {
              renderMode: "markers",
              positionMode: "manual",
              nodes,
              startNodeId: activeRoomId,
              transitionOptions: reducedMotion
                ? { speed: 0, effect: "fade", showLoader: false }
                : { speed: 6, effect: "fade", showLoader: true },
            },
          ],
        ],
      });

      const vtPlugin = viewer.getPlugin(VirtualTourPlugin) as VirtualTourPlugin;

      vtPlugin.addEventListener("node-changed", (event) => {
        if (!cancelled && event.node?.id) {
          onRoomChangeRef.current(event.node.id);
        }
      });

      viewerRef.current = viewer;
      tourPluginRef.current = vtPlugin;
    } catch {
      if (!cancelled) {
        onError("Interactive 360° viewer could not start on this device.");
      }
    }

    return () => {
      cancelled = true;
      tourPluginRef.current = null;
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
    // Intentionally initialize viewer once per tour mount; room changes use setCurrentNode below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour, reducedMotion]);

  useEffect(() => {
    const vt = tourPluginRef.current;
    if (!vt) return;
    try {
      const current = vt.getCurrentNode();
      if (current && current.id !== activeRoomId) {
        void vt.setCurrentNode(activeRoomId);
      }
    } catch {
      // Ignore transition races while switching rapidly.
    }
  }, [activeRoomId]);

  return (
    <div
      ref={containerRef}
      style={{ touchAction: "pan-y" }}
      className="h-[340px] w-full overflow-hidden rounded-md border border-border bg-surface-muted sm:h-[420px]"
      aria-label="Interactive 360 degree room panorama"
    />
  );
}
