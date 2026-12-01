/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep the heavy 3D libraries tree-shaken to the routes that import them.
  experimental: {
    optimizePackageImports: ['three', '@react-three/drei'],
  },
};

module.exports = nextConfig;
