import type { Metadata } from "next";
import ShowcaseSlides from "@/components/ShowcaseSlides";

export const metadata: Metadata = {
    title: "Investor Showcase | Portalflow",
    description:
        "Power & Implementation dual-core poster: aim.link infrastructure, Portalflow AI tax portal, last-mile implementation, and North American TAM.",
};

export default function ShowcasePage() {
    return (
        <div className="min-h-screen bg-[#030712] text-white">
            <ShowcaseSlides />
        </div>
    );
}
