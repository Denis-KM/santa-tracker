// Wraps longitude into the [-180, 180] range.
export function normalizeLng(lng) {
  return ((((lng + 180) % 360) + 360) % 360) - 180
}

// Interpolates between two points along the shortest path in longitude,
// so a leg crossing the date line doesn't go around the whole globe.
export function interpolate(a, b, t) {
  let dLng = b.lng - a.lng
  if (dLng > 180) dLng -= 360
  if (dLng < -180) dLng += 360
  return {
    lat: a.lat + (b.lat - a.lat) * t,
    lng: normalizeLng(a.lng + dLng * t),
  }
}

// Distance in km between two points (haversine formula).
export function distanceKm(a, b) {
  const R = 6371
  const toRad = (d) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}
