/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
    ],
  },
  webpack: (config) => {
    const path = require('path');
    config.resolve.alias['@'] = path.resolve(__dirname, 'src');
    return config;
  },
  typescript: {
    ignoreBuildErrors: true, // don't fail build on TS errors
  },
  eslint: {
    ignoreDuringBuilds: true, // don't fail build on lint errors
  },
  // ❌ Remove output: 'export'
  // output: 'export', 
};

module.exports = nextConfig;
