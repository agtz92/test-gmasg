/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Permite importar el JSON que vive un nivel arriba del proyecto Next
  experimental: {
    externalDir: true
  }
};

export default nextConfig;
