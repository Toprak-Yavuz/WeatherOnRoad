const KEY = 'wor-saved-trips';

export function loadTrips() {
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function persist(trips) {
  localStorage.setItem(KEY, JSON.stringify(trips));
}

export function saveTrip(trip) {
  const trips = loadTrips();
  // Skip exact duplicates (same origin/destination coordinates).
  const exists = trips.some(
    t =>
      t.origin?.lat === trip.origin?.lat &&
      t.origin?.lon === trip.origin?.lon &&
      t.destination?.lat === trip.destination?.lat &&
      t.destination?.lon === trip.destination?.lon,
  );
  if (exists) return trips;
  const next = [{ ...trip, id: Date.now(), savedAt: Date.now() }, ...trips];
  persist(next);
  return next;
}

export function deleteTrip(id) {
  const next = loadTrips().filter(t => t.id !== id);
  persist(next);
  return next;
}
