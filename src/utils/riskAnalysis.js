import { DANGER_ZONES } from './demoData';

/** Risk color from report count */
export function getRiskFromCount(count) {
  if (count >= 8) return { level: 'High', color: '#ef4444', label: 'red' };
  if (count >= 4) return { level: 'Moderate', color: '#f97316', label: 'orange' };
  return { level: 'Low', color: '#22c55e', label: 'green' };
}

/** Haversine distance in km */
export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Simulated "AI" risk score (0–100) from nearby zones + incidents.
 * Not real ML — deterministic for demo.
 */
export function computeRiskScore(userLat, userLng, zones = DANGER_ZONES, incidents = []) {
  if (!userLat || !userLng) {
    return {
      score: 45,
      label: 'Moderate Risk',
      summary: 'Enable location for a personalized analysis.',
      nearbyReports: 0,
    };
  }

  let nearbyReports = 0;
  let zoneWeight = 0;

  zones.forEach((z) => {
    const d = distanceKm(userLat, userLng, z.lat, z.lng);
    if (d < 2) {
      nearbyReports += z.reports;
      zoneWeight += z.reports * (1 - d / 2);
    }
  });

  incidents.forEach((inc) => {
    if (inc.lat && inc.lng) {
      const d = distanceKm(userLat, userLng, inc.lat, inc.lng);
      if (d < 1.5) nearbyReports += 1;
    }
  });

  const score = Math.min(100, Math.round(25 + zoneWeight * 2 + nearbyReports * 3));
  let label = 'Low Risk';
  if (score >= 70) label = 'High Risk';
  else if (score >= 45) label = 'Moderate Risk';

  return {
    score,
    label,
    summary: 'Based on recent community reports and known risk zones near you.',
    nearbyReports,
  };
}

/** Merge hardcoded zones with Firestore incident clusters (simple grid) */
export function buildHeatmapZones(dangerZones, incidents) {
  const zones = dangerZones.map((z) => ({
    ...z,
    reports: z.reports,
    source: 'zone',
  }));

  // Bump counts for zones near recent incidents
  incidents.forEach((inc) => {
    if (!inc.lat || !inc.lng) return;
    let matched = false;
    zones.forEach((z) => {
      if (distanceKm(z.lat, z.lng, inc.lat, inc.lng) < 0.5) {
        z.reports += 1;
        matched = true;
      }
    });
    if (!matched) {
      zones.push({
        id: `inc-${inc.id}`,
        name: inc.location || 'Reported area',
        lat: inc.lat,
        lng: inc.lng,
        reports: 1,
        source: 'incident',
      });
    }
  });

  return zones;
}
