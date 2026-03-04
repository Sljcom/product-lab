import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";
import L from "leaflet";
import { Badge } from "@/components/ui/Badge";
import type { Activity } from "@/types/trip";

// Fix Leaflet default marker icons
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface MapViewProps {
  activities: Activity[];
}

const DAY_COLORS = [
  "#2563eb", "#dc2626", "#16a34a", "#d97706", "#7c3aed",
  "#0891b2", "#e11d48", "#65a30d", "#ea580c", "#6366f1",
];

export function MapView({ activities }: MapViewProps) {
  const mapRef = useRef<LeafletMap>(null);

  const geoActivities = activities.filter(
    (a) => a.lat !== null && a.lng !== null
  );

  useEffect(() => {
    if (!mapRef.current || geoActivities.length === 0) return;

    const bounds = L.latLngBounds(
      geoActivities.map((a) => [a.lat!, a.lng!] as L.LatLngTuple)
    );
    mapRef.current.fitBounds(bounds, { padding: [40, 40] });
  }, [geoActivities]);

  if (geoActivities.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 py-20">
        <p className="text-sm text-gray-500">
          No activities with locations yet. Add locations to see them on the map.
        </p>
      </div>
    );
  }

  const center: [number, number] = [
    geoActivities.reduce((sum, a) => sum + a.lat!, 0) / geoActivities.length,
    geoActivities.reduce((sum, a) => sum + a.lng!, 0) / geoActivities.length,
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200">
      <MapContainer
        ref={mapRef}
        center={center}
        zoom={13}
        className="h-[400px] w-full sm:h-[500px]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {geoActivities.map((activity) => {
          const color = DAY_COLORS[activity.day_index % DAY_COLORS.length]!;
          const icon = L.divIcon({
            className: "custom-marker",
            html: `<div style="background:${color};width:24px;height:24px;border-radius:50%;border:2px solid white;box-shadow:0 2px 4px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;color:white;font-size:11px;font-weight:bold;">${activity.day_index + 1}</div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          });

          return (
            <Marker
              key={activity.id}
              position={[activity.lat!, activity.lng!]}
              icon={icon}
            >
              <Popup>
                <div className="space-y-1">
                  <p className="font-semibold">{activity.name}</p>
                  {activity.location && (
                    <p className="text-xs text-gray-500">{activity.location}</p>
                  )}
                  <Badge>Day {activity.day_index + 1}</Badge>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
