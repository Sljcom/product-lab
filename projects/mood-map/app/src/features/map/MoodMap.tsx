import { useMemo } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import type { MoodEntry } from "@/types";
import { MOOD_CONFIG } from "@/types";
import { formatRelativeTime } from "@/lib/moodUtils";

interface MoodMapProps {
  entries: MoodEntry[];
  center?: [number, number];
}

// Default center: roughly center of continental USA
const DEFAULT_CENTER: [number, number] = [39.5, -98.35];
const DEFAULT_ZOOM = 4;

function FlyToNewest({ entries }: { entries: MoodEntry[] }) {
  const map = useMap();
  const newest = entries.find((e) => e.lat !== null && e.lng !== null);
  if (newest?.lat && newest?.lng) {
    map.setView([newest.lat, newest.lng], Math.max(map.getZoom(), 13), { animate: true });
  }
  return null;
}

export function MoodMap({ entries, center }: MoodMapProps) {
  const entriesWithLocation = useMemo(
    () => entries.filter((e): e is MoodEntry & { lat: number; lng: number } =>
      e.lat !== null && e.lng !== null
    ),
    [entries]
  );

  const mapCenter: [number, number] =
    center ??
    (entriesWithLocation.length > 0
      ? [entriesWithLocation[0].lat, entriesWithLocation[0].lng]
      : DEFAULT_CENTER);

  const zoom = entriesWithLocation.length > 0 ? 13 : DEFAULT_ZOOM;

  return (
    <MapContainer
      center={mapCenter}
      zoom={zoom}
      className="w-full h-full"
      scrollWheelZoom={true}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
        maxZoom={19}
      />

      {entriesWithLocation.length === 0 && center && (
        <FlyToNewest entries={entries} />
      )}

      {entriesWithLocation.map((entry) => {
        const config = MOOD_CONFIG[entry.moodLevel];
        return (
          <CircleMarker
            key={entry.id}
            center={[entry.lat, entry.lng]}
            radius={10}
            pathOptions={{
              fillColor: config.color,
              fillOpacity: 0.85,
              color: "white",
              weight: 2,
            }}
          >
            <Popup>
              <div className="min-w-[140px]">
                <div
                  className="inline-block px-2 py-0.5 rounded-full text-white text-xs font-semibold mb-1"
                  style={{ backgroundColor: config.color }}
                >
                  {config.label}
                </div>
                {entry.placeName && (
                  <p className="text-sm font-medium text-gray-800">{entry.placeName}</p>
                )}
                <p className="text-xs text-gray-500">{formatRelativeTime(entry.createdAt)}</p>
                {entry.note && (
                  <p className="text-xs text-gray-600 mt-1 italic">"{entry.note}"</p>
                )}
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
