import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  // The legacy routes remain available as redirects when the Next app is deployed.
  async redirects() {
    return [
      { source: '/itaka/cover.jpg', destination: '/images/itaka-cover.jpg', permanent: true },
      { source: '/itaka/itaka.pdf', destination: '/downloads/itaka.pdf', permanent: true },
      { source: '/itaka/itaka.fb2', destination: '/downloads/itaka.fb2', permanent: true },
      { source: '/itaka.pdf', destination: '/downloads/itaka.pdf', permanent: true },
      { source: '/itaka.fb2', destination: '/downloads/itaka.fb2', permanent: true },
      { source: '/aegean.png', destination: '/images/aegean.png', permanent: true },
    ];
  },
};
export default nextConfig;
