/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  // The old résumé URL may already be shared (LinkedIn, past applications): keep it working.
  async redirects() {
    return [{ source: "/Resume.pdf", destination: "/Resume_latest.pdf", permanent: true }]
  },
}

export default nextConfig
