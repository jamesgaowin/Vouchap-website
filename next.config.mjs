/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // Wider breakpoints so optimized logos/icons can request enough pixels on retina when not using `unoptimized`
        deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 2560, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512],
        formats: ["image/webp"],
    },
    async headers() {
        return [
            {
                source: '/.well-known/assetlinks.json',
                headers: [
                    {
                        key: 'Content-Type',
                        value: 'application/json',
                    },
                    {
                        key: 'Access-Control-Allow-Origin',
                        value: '*',
                    },
                ],
            },
        ];
    },
    async redirects() {
        return [
            {
                source: '/privacy',
                destination: 'https://www.aim.link/privacy',
                permanent: true,
            },
            {
                source: '/terms',
                destination: 'https://www.aim.link/terms',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
