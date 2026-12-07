import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Old URLs for projects that were renamed. Keep these so shared links still work.
  async redirects() {
    return [
      { source: "/work/nigeria-emergency-alert", destination: "/work/safeng", permanent: true },
      { source: "/work/nigeria-emergency-alert/:path*", destination: "/work/safeng/:path*", permanent: true },
    ];
  },
  // Interactive motion-system pages live in /public/motion as standalone HTML.
  async rewrites() {
    return [{ source: "/motion/:name", destination: "/motion/:name.html" }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
