/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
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
