import type { AddressSuggestion } from '@/types/app';
import { DEMO_ADDRESS_SUGGESTIONS } from './demo-data';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true' || process.env.DEMO_MODE === 'true';

export async function geocodeAddress(query: string): Promise<AddressSuggestion[]> {
  if (DEMO_MODE || !MAPBOX_TOKEN) {
    // Filter demo suggestions based on query
    const q = query.toLowerCase();
    return DEMO_ADDRESS_SUGGESTIONS.filter(
      s =>
        s.address.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.zip.includes(q)
    );
  }

  try {
    const encoded = encodeURIComponent(query);
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encoded}.json?access_token=${MAPBOX_TOKEN}&country=US&types=address&limit=5`;
    const res = await fetch(url);
    if (!res.ok) return [];

    const data = await res.json() as MapboxResponse;
    return data.features.map(f => ({
      id: f.id,
      address: f.text + (f.address ? ` ${f.address}` : ''),
      city: f.context?.find(c => c.id.startsWith('place'))?.text ?? '',
      state: f.context?.find(c => c.id.startsWith('region'))?.short_code?.replace('US-', '') ?? '',
      zip: f.context?.find(c => c.id.startsWith('postcode'))?.text ?? '',
      lat: f.center[1] ?? 0,
      lng: f.center[0] ?? 0,
    }));
  } catch {
    return [];
  }
}

interface MapboxFeature {
  id: string;
  text: string;
  address?: string;
  center: [number, number];
  context?: Array<{ id: string; text: string; short_code?: string }>;
}

interface MapboxResponse {
  features: MapboxFeature[];
}
