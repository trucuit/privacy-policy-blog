/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/policy-qr',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
