import { Providers } from "./providers";
import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const poppins = Poppins({
    weight: ['400', '500', '600', '700', '800', '900'],
    subsets: ["latin"],
    variable: "--font-poppins"
});

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
};

export const metadata: Metadata = {
    title: "Portalflow",
    description: "Automate your bookkeeping with AI. Designed for new immigrants, entrepreneurs, and self-employed professionals.",
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: 'any' },
            { url: '/logo.png?v=20261105', type: 'image/png' },
        ],
        shortcut: '/favicon.ico',
        apple: '/logo.png?v=20261105',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable} ${poppins.variable}`} suppressHydrationWarning>
            <body className="font-sans antialiased min-w-0 overflow-x-hidden">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
