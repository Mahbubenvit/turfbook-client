const API_URL = process.env.API_URL || "http://localhost:5050";

// /api-এর request Next.js নিজে backend-এ পাঠায়, তাই cookie একই site-এর থাকে
const nextConfig = {
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },
};

export default nextConfig;
