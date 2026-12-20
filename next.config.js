/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["next-mdx-remote"],
  env: { BUILD_TIMESTAMP: new Date().toISOString() },
  images: { remotePatterns: [{protocol:"https",hostname:"assets.chanhdai.com"},{protocol:"https",hostname:"images.unsplash.com"}], qualities:[75,100] },
};
module.exports = nextConfig;
