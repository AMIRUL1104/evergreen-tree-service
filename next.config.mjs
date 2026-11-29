/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Add remotePatterns here only if you host gallery photos on a CDN.
  },
};

export default nextConfig;
