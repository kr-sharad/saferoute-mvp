// Bangalore-area demo danger zones (lat/lng + report counts)
export const DANGER_ZONES = [
  { id: 'z1', name: 'MG Road Metro', lat: 12.9758, lng: 77.6063, reports: 9 },
  { id: 'z2', name: 'Brigade Road', lat: 12.9716, lng: 77.6074, reports: 6 },
  { id: 'z3', name: 'Cubbon Park East', lat: 12.9767, lng: 77.5929, reports: 3 },
  { id: 'z4', name: 'Indiranagar 100ft Rd', lat: 12.9784, lng: 77.6408, reports: 11 },
  { id: 'z5', name: 'Koramangala 5th Block', lat: 12.9352, lng: 77.6245, reports: 8 },
  { id: 'z6', name: 'Jayanagar 4th Block', lat: 12.9308, lng: 77.5838, reports: 4 },
  { id: 'z7', name: 'Yeshwanthpur Station', lat: 13.0287, lng: 77.5498, reports: 7 },
  { id: 'z8', name: 'Electronic City Phase 1', lat: 12.8456, lng: 77.6603, reports: 5 },
  { id: 'z9', name: 'Hebbal Flyover', lat: 13.0358, lng: 77.5970, reports: 2 },
  { id: 'z10', name: 'Marathahalli Bridge', lat: 12.9591, lng: 77.6974, reports: 10 },
];

// Default map center (Bangalore)
export const DEFAULT_CENTER = { lat: 12.9716, lng: 77.5946 };

export const DEMO_INCIDENTS = [
  {
    id: 'demo-1',
    location: 'MG Road Metro',
    lat: 12.9758,
    lng: 77.6063,
    type: 'Harassment',
    description: 'Verbal harassment reported near metro exit after 9 PM.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    verified: false,
    upvotes: 3,
  },
  {
    id: 'demo-2',
    location: 'Koramangala 5th Block',
    lat: 12.9352,
    lng: 77.6245,
    type: 'Poor Lighting',
    description: 'Street lights out on side lane for past week.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    verified: false,
    upvotes: 5,
  },
  {
    id: 'demo-3',
    location: 'Marathahalli Bridge',
    lat: 12.9591,
    lng: 77.6974,
    type: 'Suspicious Activity',
    description: 'Group following lone walkers on footpath.',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    verified: false,
    upvotes: 7,
  },
];

export const DEMO_CONTACT = {
  id: 'demo-contact',
  name: 'Priya (Sister)',
  phone: '919876543210',
  relationship: 'Family',
  isPrimary: true,
};

export const INCIDENT_TYPES = [
  'Harassment',
  'Theft',
  'Assault',
  'Poor Lighting',
  'Suspicious Activity',
];
