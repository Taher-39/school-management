// src/utils/distance.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Calculate the real-world distance between two GPS coordinates.
//
// ALGORITHM: Haversine Formula
// The Earth is a sphere. We can't use simple Pythagoras (a² + b² = c²) for
// coordinates because the Earth curves. The Haversine formula accounts for
// the Earth's curvature and returns the "great-circle distance" (shortest
// path on the surface of a sphere) in kilometres.
//
// FORMULA BREAKDOWN:
//   a = sin²(Δlat/2) + cos(lat1) × cos(lat2) × sin²(Δlon/2)
//   c = 2 × atan2(√a, √(1−a))
//   distance = R × c      (R = Earth radius = 6371 km)
// ─────────────────────────────────────────────────────────────────────────────

const EARTH_RADIUS_KM = 6371;

// Convert degrees to radians (Math trig functions use radians, not degrees)
const toRad = (degrees: number): number => (degrees * Math.PI) / 180;

/**
 * Returns distance in kilometres between two GPS coordinates.
 * @param lat1 - Latitude of point A
 * @param lon1 - Longitude of point A
 * @param lat2 - Latitude of point B
 * @param lon2 - Longitude of point B
 */
export const haversineDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const deltaLat = toRad(lat2 - lat1);
  const deltaLon = toRad(lon2 - lon1);

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(deltaLon / 2) *
      Math.sin(deltaLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_KM * c; // Distance in km
};
