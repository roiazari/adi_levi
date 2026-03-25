/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.roistudio.co.il",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
