import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      // The calendar became a view of the Events page.
      { source: "/calendar", destination: "/events?view=calendar", permanent: false },
    ];
  },
};

export default nextConfig;
