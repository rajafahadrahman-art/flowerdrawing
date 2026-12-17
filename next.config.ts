import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Affiliate product images are served from our sister site, drawinging.com.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "drawinging.com",
        pathname: "/images/affiliate/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/tools/draw-along-preview",
        destination: "/tools/draw-along/",
        permanent: true,
      },
      {
        source: "/tools/draw-along-preview/",
        destination: "/tools/draw-along/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
