'use client';

import { useEffect, useRef } from 'react';

interface PropertyMapProps {
  lat: number;
  lng: number;
  address: string;
  className?: string;
}

export default function PropertyMap({ lat, lng, address, className }: PropertyMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Dynamically import Leaflet to avoid SSR issues
    async function initMap() {
      const L = (await import('leaflet')).default;
      // Leaflet CSS is loaded via globals.css (link added there)
      // Fix default marker icons (broken in webpack builds)
      const DefaultIcon = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      });

      if (!mapRef.current) return;

      const map = L.map(mapRef.current, {
        center: [lat, lng],
        zoom: 15,
        scrollWheelZoom: false,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      L.marker([lat, lng], { icon: DefaultIcon })
        .addTo(map)
        .bindPopup(`<strong>${address}</strong>`)
        .openPopup();

      mapInstanceRef.current = map;
    }

    void initMap();

    return () => {
      if (mapInstanceRef.current) {
        (mapInstanceRef.current as { remove: () => void }).remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, address]);

  return (
    <div className={`bg-white rounded-card border border-mist shadow-card overflow-hidden ${className ?? ''}`}>
      <div
        ref={mapRef}
        className="h-64 w-full"
        aria-label={`Map showing ${address}`}
      />
    </div>
  );
}
