"use client";

import type { TourData } from "@/types/listing";

interface TourFallbackProps {
  tour: TourData;
  activeRoomId: string;
  onSelectRoom: (roomId: string) => void;
  reason?: string;
  onTryInteractive?: () => void;
}

export function TourFallback({
  tour,
  activeRoomId,
  onSelectRoom,
  reason,
  onTryInteractive,
}: TourFallbackProps) {
  const activeRoom =
    tour.rooms.find((r) => r.id === activeRoomId) ?? tour.rooms[0];

  if (!activeRoom) return null;

  return (
    <div className="space-y-4">
      {reason && (
        <p className="rounded-md border border-border-strong bg-surface-muted px-3.5 py-2 text-xs text-ink">
          {reason}
        </p>
      )}

      <div className="overflow-hidden rounded-md border border-border bg-surface-muted">
        <img
          src={activeRoom.panoramaUrl}
          alt={`Flat panorama preview of ${activeRoom.name} (placeholder CC0 photo)`}
          width={2048}
          height={1024}
          className="aspect-[2/1] w-full object-cover"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Select room preview">
          {tour.rooms.map((room) => {
            const active = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectRoom(room.id)}
                className={`min-h-[44px] rounded-md border px-3 text-sm font-medium transition-colors ${
                  active
                    ? "border-bronze-dark bg-bronze text-white"
                    : "border-border-strong bg-surface text-ink hover:bg-surface-muted"
                }`}
              >
                {room.name}
              </button>
            );
          })}
        </div>

        {onTryInteractive && (
          <button
            type="button"
            onClick={onTryInteractive}
            className="min-h-[44px] rounded-md border border-border-strong bg-surface px-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            Try interactive 360°
          </button>
        )}
      </div>
    </div>
  );
}
