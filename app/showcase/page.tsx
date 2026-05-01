import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ShowcaseSlides from "@/components/ShowcaseSlides";

export const metadata: Metadata = {
    title: "Investor Showcase | Vouchap",
    description:
        "Conference-ready slides: firm–client tax CRM, AI intent for the filing last mile, North America market scale, aim.link platform leverage, and tax filing marketplace (firm templates, client orders)—powered by aim.link.",
};

export default function ShowcasePage() {
    return (
        <div className="min-h-screen bg-[#0c0618] text-white">
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0c0618]/85 backdrop-blur-md">
                <div className="mx-auto flex h-14 max-w-[1920px] items-center justify-between px-4 sm:px-6">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white"
                    >
                        <Image src="/logo.png" alt="" width={32} height={32} className="h-8 w-8 object-contain" />
                        <span className="hidden sm:inline">Back to Vouchap</span>
                    </Link>
                    <div className="flex items-center gap-3">
                        <Image
                            src="/partner-aimlink-dark.png"
                            alt="aim.link"
                            width={120}
                            height={32}
                            className="h-7 w-auto object-contain opacity-95"
                        />
                        <span className="hidden text-xs font-semibold uppercase tracking-widest text-violet-300/90 sm:inline">
                            Investor showcase
                        </span>
                    </div>
                </div>
            </header>

            <ShowcaseSlides />
        </div>
    );
}
