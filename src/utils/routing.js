export async function fetchRoute(origin, destination) {
  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${origin.lon},${origin.lat};${destination.lon},${destination.lat}` +
    `?overview=full&geometries=geojson&steps=true`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Routing service unavailable');
  const data = await res.json();
  if (data.code !== 'Ok' || !data.routes?.length) {
    throw new Error("Couldn't find a driving route between these points");
  }
  const r = data.routes[0];
  return {
    geometry: r.geometry.coordinates, // [[lon, lat], ...]
    distanceMeters: r.distance,
    durationSeconds: r.duration,
  };
}

function haversine(lon1, lat1, lon2, lat2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function snapToRoute(clickLat, clickLon, geometry, durationSeconds, departureTime) {
  if (!geometry?.length) return null;

  const cumdist = [0];
  for (let i = 1; i < geometry.length; i++) {
    cumdist.push(cumdist[i - 1] + haversine(...geometry[i - 1], ...geometry[i]));
  }
  const totalDist = cumdist[cumdist.length - 1];
  if (totalDist === 0) return null;

  let minDist = Infinity;
  let bestFrac = 0;
  let bestLat = clickLat, bestLon = clickLon;

  for (let i = 0; i < geometry.length - 1; i++) {
    const [lon1, lat1] = geometry[i];
    const [lon2, lat2] = geometry[i + 1];
    const dx = lon2 - lon1, dy = lat2 - lat1;
    const lenSq = dx * dx + dy * dy;
    let t = lenSq > 0 ? ((clickLon - lon1) * dx + (clickLat - lat1) * dy) / lenSq : 0;
    t = Math.max(0, Math.min(1, t));
    const projLat = lat1 + t * dy;
    const projLon = lon1 + t * dx;
    const d = haversine(projLon, projLat, clickLon, clickLat);
    if (d < minDist) {
      minDist = d;
      bestLat = projLat;
      bestLon = projLon;
      bestFrac = (cumdist[i] + t * (cumdist[i + 1] - cumdist[i])) / totalDist;
    }
  }

  const cumulativeSeconds = bestFrac * durationSeconds;
  const arrivalTime = departureTime + cumulativeSeconds * 1000;
  return { lat: bestLat, lon: bestLon, cumulativeSeconds, arrivalTime };
}

export function sampleRouteGeometry(geometry, distanceMeters, durationSeconds, departureTime, N = 6) {
  if (!geometry?.length) return [];

  // Cumulative distances along polyline
  const cumdist = [0];
  for (let i = 1; i < geometry.length; i++) {
    cumdist.push(cumdist[i - 1] + haversine(...geometry[i - 1], ...geometry[i]));
  }
  const totalDist = cumdist[cumdist.length - 1];

  const points = [];
  for (let k = 0; k < N; k++) {
    const frac = k / (N - 1);
    const target = frac * totalDist;

    // Binary search for segment
    let lo = 0, hi = cumdist.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      cumdist[mid] <= target ? (lo = mid) : (hi = mid);
    }

    const segLen = cumdist[hi] - cumdist[lo];
    const t = segLen > 0 ? (target - cumdist[lo]) / segLen : 0;
    const [lon1, lat1] = geometry[lo];
    const [lon2, lat2] = geometry[Math.min(hi, geometry.length - 1)];

    const lat = lat1 + t * (lat2 - lat1);
    const lon = lon1 + t * (lon2 - lon1);
    const cumulativeSeconds = frac * durationSeconds;
    const arrivalTime = departureTime + cumulativeSeconds * 1000;

    points.push({ lat, lon, arrivalTime, cumulativeSeconds, place: null });
  }
  return points;
}
