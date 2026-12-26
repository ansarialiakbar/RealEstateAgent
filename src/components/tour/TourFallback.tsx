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
        <p className="rounded-md border border-border-strong bg-surface-muted px-3.5 py-2 text-[13px] text-ink">
          {reason}
        </p>
      )}

      <div className="relative overflow-hidden rounded-md border border-deep bg-deep">
        <img
          src={activeRoom.panoramaUrl}
          alt={`Flat panorama preview of ${activeRoom.name} (placeholder CC0 photo)`}
          width={2048}
          height={1024}
          className="aspect-[2/1] w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-md border border-brass bg-deep px-3 py-1 text-[13px] font-medium text-cream-on-deep">
          {activeRoom.name}
        </span>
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

        {onTryInteractive && (
          <button
            type="button"
            onClick={onTryInteractive}
            className="min-h-[44px] rounded-md border border-deep bg-surface px-4 text-sm font-medium text-deep transition-colors hover:bg-surface-muted"
          >
            Try interactive 360°
          </button>
        )}
      </div>
    </div>
  );
}
