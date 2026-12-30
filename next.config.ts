import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/ads.txt',
        destination: 'https://adstxt.journeymv.com/sites/f8631653-1135-4909-abd7-137716619448/ads.txt',
        statusCode: 301,
      },
      {
        source: '/sales-tax-by-state',
        destination: '/sales-tax',
        statusCode: 301,
      },
      // DC canonical slug is /dc; preserve old district-of-columbia URLs.
      {
        source: '/district-of-columbia',
        destination: '/dc',
        statusCode: 301,
      },
      {
        source: '/district-of-columbia/property-tax',
        destination: '/dc/property-tax',
        statusCode: 301,
      },
      // No-sales-tax states have no /sales-tax calculator page; send to the state hub.
      {
        source: '/alaska/sales-tax',
        destination: '/alaska',
        statusCode: 301,
      },
      {
        source: '/montana/sales-tax',
        destination: '/montana',
        statusCode: 301,
      },
      {
        source: '/new-hampshire/sales-tax',
        destination: '/new-hampshire',
        statusCode: 301,
      },
      {
        source: '/oregon/sales-tax',
        destination: '/oregon',
        statusCode: 301,
      },
      {
        source: '/dc/sales-tax',
        destination: '/dc',
        statusCode: 301,
      },
    ]
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "startupfa.me",
      },
    ],
  },
};
export default nextConfig;
