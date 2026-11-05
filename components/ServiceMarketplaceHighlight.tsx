import Image from "next/image";
import Link from "next/link";
import { ASSET_V } from "@/lib/landingAssets";
import { screenshotImage } from "@/lib/screenshotImage";

const PLATFORM_BASE = (process.env.NEXT_PUBLIC_WEB_APP_URL || "https://platform.vouchap.com").replace(/\/$/, "");
/** Client Tax Filing → Service Marketplace catalog (web app). */
const SERVICE_MARKETPLACE_URL = `${PLATFORM_BASE}/tax-filing/service-catalog`;

export default function ServiceMarketplaceHighlight() {
    return (
        <section
            id="marketplace"
            className="border-y border-gray-200 bg-gradient-to-b from-violet-50/80 via-white to-gray-50/80 py-24 dark:border-white/5 dark:from-violet-950/25 dark:via-black dark:to-black"
        >
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14">
                <div className="min-w-0">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED] dark:text-violet-400">
                        Service Marketplace
                    </p>
                    <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight text-gray-900 text-balance dark:text-white lg:text-4xl">
                        Publish filing packages clients can search and order
                    </h2>
                    <p className="mb-6 leading-relaxed text-gray-600 dark:text-gray-400">
                        Firms list North America offerings—personal and corporate—USA and Canada (for example 1040, 1120-S, T1,
                        T2). Clients use filters and search to find the right template and place an order for tax preparation
                        without a dozen back-and-forth emails.
                    </p>
                    <ul className="mb-8 space-y-2.5 text-sm text-gray-700 dark:text-gray-300">
                        <li>
                            <span className="font-semibold text-gray-900 dark:text-white">Catalog, not only a portal:</span>{" "}
                            structured SKUs with clear scopes so buyers know what they are purchasing.
                        </li>
                        <li>
                            <span className="font-semibold text-gray-900 dark:text-white">Discovery + conversion:</span>{" "}
                            marketplace sits alongside firm-led invites—grow inbound demand from serious taxpayers.
                        </li>
                    </ul>
                    <Link
                        href={SERVICE_MARKETPLACE_URL}
                        className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-violet-500/25 transition hover:scale-[1.02] hover:bg-[#6d28d9]"
                    >
                        Open Service Marketplace
                        <span aria-hidden>→</span>
                    </Link>
                    <p className="mt-4 text-xs text-gray-500 dark:text-gray-500">
                        Sign in to your workspace required. New users can register from the platform home.
                    </p>
                </div>
                <div className="relative flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_28px_80px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-black/60 dark:shadow-[0_28px_80px_rgba(0,0,0,0.5)]">
                        <Image
                            {...screenshotImage}
                            src={`/vouchap_landing_assets/web_tax_filing_marketplace.png?v=${ASSET_V}`}
                            alt="Portalflow Service Marketplace with US and Canada tax service cards"
                            width={1024}
                            height={632}
                            className="h-auto w-full object-contain"
                            priority={false}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
