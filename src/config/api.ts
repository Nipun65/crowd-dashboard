// Endpoint paths come from the problem statement. Socket event names are
// ASSUMPTIONS until confirmed against Swagger / the Figma comments.
export const ENDPOINTS = {
  login: '/api/auth/login',
  dwell: '/api/analytics/dwell',
  footfall: '/api/analytics/footfall',
  occupancy: '/api/analytics/occupancy',
  demographics: '/api/analytics/demographics',
  entries: '/api/analytics/entry-exit',
} as const;

export const SOCKET_EVENTS = {
  alert: 'alert',
  liveOccupancy: 'live_occupancy',
} as const;
