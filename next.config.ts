import type { NextConfig } from 'next';

const appUrlHost = (() => {
  try {
    return process.env.APP_URL ? new URL(process.env.APP_URL).hostname : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    '**.run.app',
    '**.asia-southeast1.run.app',
    '**.googleusercontent.com',
    '**.google.com',
    'localhost',
    '127.0.0.1',
    ...(appUrlHost ? [appUrlHost] : []),
  ],
};

export default nextConfig;
