/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    minimumCacheTTL: 2678400, // 31 days, so Vercel does not resize the same photos again and again
  },
};

module.exports = nextConfig;
