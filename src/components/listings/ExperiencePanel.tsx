"use client";

import { useState } from "react";
import type { FloorPlanData, TourData } from "@/types/listing";
import { FloorPlan3DSection } from "@/components/three/FloorPlan3DSection";
import { TourSection } from "@/components/tour/TourSection";

interface ExperiencePanelProps {
  plan: FloorPlanData;
  tour?: TourData;
  has3dPlan: boolean;
}

export function ExperiencePanel({
  plan,
  tour,
  has3dPlan,
}: ExperiencePanelProps) {
  const [controlledRoomId, setControlledRoomId] = useState<string | undefined>();

  function handleOpenTourRoom(tourRoomId: string) {
    setControlledRoomId(tourRoomId);
    const el = document.getElementById("tour-360");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="space-y-8">
      {has3dPlan && (
        <FloorPlan3DSection
          plan={plan}
          hasTour={Boolean(tour)}
          onOpenTourRoom={handleOpenTourRoom}
        />
      )}

      {tour && (
        <TourSection
          tour={tour}
          controlledRoomId={controlledRoomId}
          onRoomChange={(roomId) => setControlledRoomId(roomId)}
        />
      )}
    </div>
  );
}
