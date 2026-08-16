import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'CivicSense — Civic Intelligence Platform',
    short_name: 'CivicSense',
    description: 'Report civic issues in seconds. AI analyzes, community validates, and authorities are held accountable.',
    start_url: '/',
    display: 'standalone',
    background_color: '#171721',
    theme_color: '#171721',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
