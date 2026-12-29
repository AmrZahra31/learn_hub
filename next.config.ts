import type { NextConfig } from "next";

const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});




const nextConfig: NextConfig = {

  /* config options here */
  output: "standalone",
  
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc", 
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
        
      },
    },
    
  },
  
};

export default withBundleAnalyzer(nextConfig) ;
