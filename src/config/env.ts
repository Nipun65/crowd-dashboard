export const env = {
  useMock: import.meta.env.VITE_USE_MOCK !== 'false',
  siteId: import.meta.env.VITE_SITE_ID ?? '',
  siteName: import.meta.env.VITE_SITE_NAME || 'Avenue Mall',
  socketUrl: import.meta.env.VITE_SOCKET_URL || undefined,
};
