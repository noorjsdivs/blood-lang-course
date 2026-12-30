import type { NextConfig } from "next";

// The browser only talks to Next.js. Next.js passes /api/... on to the Blood API,
// so everything has one address and we need no CORS setup.
const config: NextConfig = {
  // Compression waits for more data before it sends anything, and that would hold back our live updates.
  compress: false,
  async rewrites() {
    return [{ source: "/api/:path*", destination: "http://127.0.0.1:8080/:path*" }];
  },
};

export default config;
