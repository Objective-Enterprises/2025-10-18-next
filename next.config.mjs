/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [new URL('https://images.dog.ceo/**')],
  },
};

export default nextConfig;
