/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Next.js 16 uses Turbopack by default. An empty turbopack config is
  // sufficient — html2pdf.js SSR safety is handled via typeof window guard.
  turbopack: {},
}

export default nextConfig
