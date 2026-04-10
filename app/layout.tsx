import { Providers } from "./providers";
import type { Metadata } from "next";
import { Inter, Outfit, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const poppins = Poppins({
    weight: ['400', '500', '600', '700', '800', '900'],
    subsets: ["latin"],
    variable: "--font-poppins"
});

export const metadata: Metadata = {
    title: "Vouchap - Snap Vouchers, Master Accounting",
    description: "Automate your bookkeeping with AI. Designed for new immigrants, entrepreneurs, and self-employed professionals.",
    icons: {
        icon: '/logo3.png',
        shortcut: '/logo3.png',
        apple: '/logo3.png',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable} ${poppins.variable}`} suppressHydrationWarning>
            <body className="font-sans antialiased">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
