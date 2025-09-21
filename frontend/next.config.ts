import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: false, // Temporarily disabled for MindAR compatibility
  
  // ESM externals configuration for MindAR compatibility
  experimental: {
    esmExternals: 'loose', // Allow loose ESM handling for MindAR
  },
  
  // Webpack configuration for MindAR
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    
    // Allow MindAR to use eval
    config.externals = config.externals || [];
    config.externals.push({
      'mind-ar': 'mind-ar'
    });
    
    return config;
  }
  
  // Headers removed to disable CSP completely for MindAR development
  // This allows MindAR to use eval, Web Workers, and data URLs without restrictions
};

export default nextConfig;
