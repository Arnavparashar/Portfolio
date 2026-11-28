/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Served to browsers that accept them; others get the original PNG
    // (transparency is preserved in all three formats).
    formats: ['image/avif', 'image/webp']
  }
};
module.exports = nextConfig;
