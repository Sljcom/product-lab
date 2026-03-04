import { useState, useCallback } from "react";

interface GeoResult {
  lat: number;
  lng: number;
}

interface UseGeolocationReturn {
  location: GeoResult | null;
  error: string | null;
  loading: boolean;
  requestLocation: () => Promise<GeoResult | null>;
}

export function useGeolocation(): UseGeolocationReturn {
  const [location, setLocation] = useState<GeoResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const requestLocation = useCallback((): Promise<GeoResult | null> => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return Promise.resolve(null);
    }

    setLoading(true);
    setError(null);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const result: GeoResult = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setLocation(result);
          setLoading(false);
          resolve(result);
        },
        (err) => {
          const msg =
            err.code === 1
              ? "Location access denied"
              : "Unable to determine your location";
          setError(msg);
          setLoading(false);
          resolve(null);
        },
        { timeout: 10000, maximumAge: 60000 }
      );
    });
  }, []);

  return { location, error, loading, requestLocation };
}
