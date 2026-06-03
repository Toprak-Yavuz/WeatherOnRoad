const NOMINATIM = 'https://nominatim.openstreetmap.org';
const HEADERS = {
  'Accept-Language': 'en',
  'User-Agent': 'WeatherOnRoad/1.0',
};

export async function searchPlaces(query) {
  if (!query || query.length < 2) return [];
  const url = `${NOMINATIM}/search?format=jsonv2&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`;
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return [];
    const data = await res.json();
    return data.map(r => ({
      label: r.display_name,
      shortLabel: r.name || r.display_name.split(',')[0].trim(),
      lat: parseFloat(r.lat),
      lon: parseFloat(r.lon),
    }));
  } catch {
    return [];
  }
}

export async function reverseGeocode(lat, lon) {
  const url = `${NOMINATIM}/reverse?format=jsonv2&lat=${lat}&lon=${lon}`;
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    const data = await res.json();
    const a = data.address || {};
    return (
      a.city || a.town || a.village || a.hamlet || a.suburb ||
      a.county || data.name ||
      data.display_name.split(',')[0].trim()
    );
  } catch {
    return null;
  }
}

export function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}
