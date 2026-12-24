/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: { unoptimized: true },
    experimental: {
        // The styles are small (Tailwind), so they travel inside the page instead of as a file the
        // browser has to fetch before it can draw anything.
        inlineCss: true,
    },
}

export default nextConfig
