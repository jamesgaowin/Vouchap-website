"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ASSET_V } from "@/lib/landingAssets";
import { screenshotImage } from "@/lib/screenshotImage";

const V = ASSET_V;
const img = (path: string) => `/vouchap_landing_assets/${path}?v=${V}`;

/** One merged story: aim.link base → Vouchap vertical (firm ↔ client) · AI last mile · NA scale */
const MERGED = {
    head: "aim.link → Vouchap · AI tax collaboration at national scale",
    sub: "One stack for firms & clients — intent beyond OCR — $160B+ North America lane.",
} as const;

/**
 * Four 16:9 layout variants of the same merged pitch (scroll-snap).
 * Pick one frame for export / venue rotation.
 */
export default function ShowcaseSlides() {
    return (
        <main
            className="h-svh snap-y snap-mandatory overflow-y-scroll scroll-smooth pt-14"
            aria-label="Investor showcase posters"
        >
            {/* Variant A — TAM + proof strip (numbers + dashboard + AI shots) */}
            <ShowcaseSection ariaTitleId="poster-a-title">
                <SlideChrome tone="violet">
                    <SlideHeader chip="A · TAM & proof" chipClass="text-violet-200" logoPriority showVouchapLockup />
                    <div className="relative z-[1] mt-2 flex min-h-0 flex-1 flex-col gap-1.5 sm:mt-3">
                        <div className="shrink-0">
                            <MergedBanner id="poster-a-title" />
                        </div>
                        <div className="shrink-0">
                            <StatRow />
                        </div>
                        {/* Fixed cap height so Insights + siblings never eat the poster (was flex-1 + fill → full-screen) */}
                        <div className="grid min-h-0 shrink-0 grid-cols-3 gap-1.5 sm:gap-2 lg:grid-cols-12 lg:gap-3 h-[clamp(6.5rem,22vh,11rem)] sm:h-[clamp(8rem,26vh,13rem)] lg:h-[clamp(8.5rem,28vh,14rem)]">
                            <Shot
                                className="h-full min-h-0 lg:col-span-5"
                                src={img("web_firm_insights.png")}
                                alt="Firm Insights dashboard"
                                caption="Scale & pipeline"
                                sizes="45vw"
                            />
                            <Shot
                                className="h-full min-h-0 lg:col-span-4"
                                src={img("web_tax_collaboration.png")}
                                alt="Tax assistant routing documents to tasks"
                                caption="Intent → task"
                                sizes="38vw"
                            />
                            <Shot
                                className="h-full min-h-0 lg:col-span-3"
                                src={img("web_expenses.png")}
                                alt="Structured expense lines"
                                caption="Line substance"
                                sizes="28vw"
                            />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            {/* Variant B — Collaboration hero + rim strip */}
            <ShowcaseSection ariaTitleId="poster-b-title">
                <SlideChrome tone="indigo">
                    <SlideHeader chip="B · Collaboration" chipClass="text-indigo-200" showVouchapLockup />
                    <div className="relative z-[1] mt-2 grid min-h-0 flex-1 grid-cols-1 content-start gap-2 lg:grid-cols-12 lg:gap-3">
                        <div className="showcase-hero-panel flex flex-col justify-center lg:col-span-4">
                            <MergedBanner id="poster-b-title" compact />
                            <div className="mt-3 flex flex-wrap gap-2">
                                <Chip>Platform</Chip>
                                <Chip>AI last mile</Chip>
                                <Chip>$160B+ NA</Chip>
                            </div>
                        </div>
                        <div className="relative min-h-[11rem] lg:col-span-8 lg:min-h-0">
                            <Shot
                                className="min-h-[11rem] lg:absolute lg:inset-0 lg:min-h-0"
                                src={img("web_firm_engagement.png")}
                                alt="Shared firm and client engagement tasks"
                                caption="Firm ↔ client on one stack"
                                sizes="55vw"
                                priority
                            />
                        </div>
                        <div className="grid h-[clamp(5.25rem,16vh,6.5rem)] min-h-0 grid-cols-4 gap-1.5 lg:col-span-12">
                            <Thumb src={img("web_firm_clients.png")} alt="CRM" label="CRM" />
                            <Thumb src={img("web_secure_portal_invite.png")} alt="Portal invite" label="Portal" />
                            <Thumb src={img("web_firm_service_catalog.png")} alt="Catalog" label="Catalog" />
                            <Thumb src={img("web_tax_filing_marketplace.png")} alt="Marketplace" label="Demand" />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            {/* Variant C — AI-forward twin panels */}
            <ShowcaseSection ariaTitleId="poster-c-title">
                <SlideChrome tone="teal">
                    <SlideHeader chip="C · AI depth" chipClass="text-teal-200" showVouchapLockup />
                    <div className="relative z-[1] mt-2 flex min-h-0 flex-1 flex-col gap-1.5 sm:mt-3">
                        <div className="shrink-0">
                            <MergedBanner id="poster-c-title" />
                        </div>
                        <div className="grid min-h-0 shrink-0 grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 h-[clamp(7.5rem,26vh,12rem)] sm:h-[clamp(8.5rem,30vh,14rem)]">
                            <Shot
                                className="h-full min-h-0"
                                src={img("web_tax_collaboration.png")}
                                alt="Document routing to engagement tasks"
                                caption="Last mile: classify & attach"
                                sizes="50vw"
                            />
                            <Shot
                                className="h-full min-h-0"
                                src={img("web_expenses.png")}
                                alt="Expense categorization"
                                caption="Beyond OCR: business lines"
                                sizes="50vw"
                            />
                        </div>
                        <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4">
                            <MiniStat v="$160B+" k="NA envelope" />
                            <MiniStat v="$145.5B" k="US" />
                            <MiniStat v="$30.3B CAD" k="Canada ’24" />
                            <MiniStat v="74.6%" k="CA micro firms" />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            {/* Variant D — Four-tile story mosaic */}
            <ShowcaseSection ariaTitleId="poster-d-title">
                <SlideChrome tone="amber">
                    <SlideHeader chip="D · Mosaic" chipClass="text-amber-200" showVouchapLockup />
                    <div className="relative z-[1] mt-2 flex min-h-0 flex-1 flex-col gap-2 sm:mt-3">
                        <div className="showcase-hero-panel shrink-0 py-3">
                            <h2 id="poster-d-title" className="showcase-hero-title text-[clamp(1.35rem,3.8vw,2.65rem)] leading-[1.08]">
                                {MERGED.head}
                            </h2>
                            <p className="showcase-tagline mt-1 text-[clamp(0.85rem,1.45vw,1.05rem)]">{MERGED.sub}</p>
                        </div>
                        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 sm:gap-2.5">
                            <TileShot
                                src={img("web_firm_engagement.png")}
                                alt="Engagement"
                                label="Vertical on aim.link"
                            />
                            <TileShot
                                src={img("web_tax_collaboration.png")}
                                alt="Collaboration AI"
                                label="Intent routing"
                            />
                            <TileShot
                                src={img("web_tax_filing_marketplace.png")}
                                alt="Marketplace"
                                label="National demand"
                            />
                            <TileShot
                                src={img("web_firm_insights.png")}
                                alt="Insights"
                                label="Ops at scale"
                            />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            <footer className="snap-start flex min-h-[16vh] flex-col items-center justify-center gap-2 px-6 pb-10 pt-6 text-center text-[0.8125rem] leading-relaxed text-white/45">
                <p>Four merged layouts (A–D) · same story · 16:9 · vouchap.com/showcase</p>
                <Link href="/" className="text-violet-300 underline-offset-4 hover:text-white hover:underline">
                    vouchap.com
                </Link>
            </footer>
        </main>
    );
}

function MergedBanner({ id, compact }: { id: string; compact?: boolean }) {
    return (
        <div className={`showcase-hero-panel shrink-0 ${compact ? "py-3" : ""}`}>
            <p className="showcase-lede text-[clamp(0.55rem,0.95vw,0.72rem)] text-violet-300/90">Merged pitch</p>
            <h2
                id={id}
                className={`showcase-hero-title mt-1 leading-[1.06] ${compact ? "text-[clamp(1.2rem,3.2vw,2.35rem)]" : "text-[clamp(1.35rem,3.85vw,2.75rem)]"}`}
            >
                {MERGED.head}
            </h2>
            {!compact ? (
                <p className="showcase-tagline mt-2 max-w-[95%] text-[clamp(0.85rem,1.45vw,1.12rem)]">{MERGED.sub}</p>
            ) : (
                <p className="mt-2 text-[clamp(0.78rem,1.2vw,0.95rem)] leading-snug text-white/85">{MERGED.sub}</p>
            )}
        </div>
    );
}

function Chip({ children }: { children: ReactNode }) {
    return (
        <span className="rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[clamp(0.58rem,1vw,0.72rem)] font-semibold uppercase tracking-wider text-white/90">
            {children}
        </span>
    );
}

function StatRow() {
    return (
        <div className="grid shrink-0 grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
            <MiniStat v="$160B+" k="NA envelope" />
            <MiniStat v="$145.5B" k="United States" />
            <MiniStat v="$30.3B CAD" k="Canada ’24" />
            <MiniStat v="74.6%" k="CA micro firms" />
        </div>
    );
}

function MiniStat({ v, k }: { v: string; k: string }) {
    return (
        <div className="rounded-lg border border-white/20 bg-black/50 px-2 py-1.5 text-center backdrop-blur-sm">
            <p className="text-[clamp(0.48rem,0.75vw,0.6rem)] font-bold uppercase tracking-wide text-white/65">{k}</p>
            <p className="showcase-hero-title text-[clamp(0.88rem,2vw,1.25rem)] leading-tight tabular-nums">{v}</p>
        </div>
    );
}

function Shot({
    src,
    alt,
    caption,
    className,
    sizes,
    priority,
}: {
    src: string;
    alt: string;
    caption: string;
    className?: string;
    sizes: string;
    priority?: boolean;
}) {
    return (
        <figure
            className={`relative min-h-0 overflow-hidden rounded-xl border border-white/30 bg-slate-950 shadow-lg ${className ?? "min-h-[6rem]"}`}
        >
            <Image
                {...screenshotImage}
                src={src}
                alt={alt}
                fill
                priority={priority}
                className="object-contain object-center p-1"
                sizes={sizes}
            />
            <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/88 to-transparent px-1.5 py-1 text-center text-[0.55rem] font-semibold uppercase tracking-wider text-white/90 sm:text-[0.58rem]">
                {caption}
            </figcaption>
        </figure>
    );
}

function Thumb({ src, alt, label }: { src: string; alt: string; label: string }) {
    return (
        <figure className="relative h-full min-h-0 overflow-hidden rounded-lg border border-white/25 bg-slate-950">
            <Image {...screenshotImage} src={src} alt={alt} fill className="object-contain object-center p-0.5" sizes="25vw" />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-black/75 py-0.5 text-center text-[0.5rem] font-bold uppercase tracking-wide text-white/95">
                {label}
            </figcaption>
        </figure>
    );
}

function TileShot({ src, alt, label }: { src: string; alt: string; label: string }) {
    return (
        <figure className="relative min-h-[5.5rem] min-w-0 overflow-hidden rounded-xl border border-white/25 bg-slate-950 shadow-md">
            <Image {...screenshotImage} src={src} alt={alt} fill className="object-contain object-center p-1" sizes="40vw" />
            <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 bg-black/78 px-1 py-1 text-center text-[clamp(0.48rem,0.85vw,0.62rem)] font-semibold uppercase tracking-wide text-amber-100">
                {label}
            </figcaption>
        </figure>
    );
}

function ShowcaseSection({ children, ariaTitleId }: { children: ReactNode; ariaTitleId: string }) {
    return (
        <section
            className="snap-start snap-always flex min-h-[calc(100svh-3.5rem)] items-center justify-center px-2 py-5 sm:px-5"
            aria-labelledby={ariaTitleId}
        >
            <PosterFrame>{children}</PosterFrame>
        </section>
    );
}

const toneStyles = {
    violet: "from-[#080612] via-[#1a0f38] to-[#05040e] border-violet-500/25 shadow-[0_0_88px_rgba(124,58,237,0.2)]",
    indigo: "from-[#070818] via-[#141038] to-[#06040c] border-indigo-400/22 shadow-[0_0_84px_rgba(99,102,241,0.18)]",
    teal: "from-[#051216] via-[#0f2826] to-[#080604] border-teal-400/22 shadow-[0_0_80px_rgba(45,212,191,0.14)]",
    amber: "from-[#100a06] via-[#1e1810] to-[#080604] border-amber-400/20 shadow-[0_0_76px_rgba(245,158,11,0.1)]",
} as const;

function SlideChrome({ tone, children }: { tone: keyof typeof toneStyles; children: ReactNode }) {
    return (
        <div
            className={`relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border bg-gradient-to-br p-[2.75%] sm:p-[3.25%] ${toneStyles[tone]}`}
        >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/[0.05] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-black/55 blur-3xl" />
            {children}
        </div>
    );
}

function SlideHeader({
    chip,
    chipClass,
    logoPriority,
    showVouchapLockup,
}: {
    chip?: string;
    chipClass?: string;
    logoPriority?: boolean;
    showVouchapLockup?: boolean;
}) {
    return (
        <div className="relative z-[1] flex shrink-0 flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-4">
                <Image
                    src="/partner-aimlink-dark.png"
                    alt="aim.link"
                    width={200}
                    height={48}
                    className="h-8 w-auto shrink-0 object-contain brightness-110 sm:h-9"
                    priority={logoPriority}
                />
                {showVouchapLockup ? (
                    <>
                        <span className="hidden h-8 w-px shrink-0 bg-white/25 sm:block" aria-hidden />
                        <div className="flex items-center gap-2">
                            <Image
                                src="/logo.png"
                                alt="Vouchap"
                                width={40}
                                height={40}
                                className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8"
                            />
                            <span className="font-poppins text-sm font-bold tracking-tight text-white sm:text-base">
                                Vouchap
                            </span>
                        </div>
                    </>
                ) : null}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
                {chip ? (
                    <span
                        className={`rounded-md border border-white/25 bg-black/55 px-2 py-0.5 text-[clamp(0.55rem,0.95vw,0.7rem)] font-extrabold uppercase tracking-widest backdrop-blur-sm ${chipClass ?? "text-white"}`}
                    >
                        {chip}
                    </span>
                ) : null}
            </div>
        </div>
    );
}

function PosterFrame({ children }: { children: ReactNode }) {
    return (
        <div
            className="flex w-[min(100vw-0.75rem,calc((100svh-5.5rem)*16/9))] shrink-0 items-center justify-center"
            style={{ aspectRatio: "16 / 9" }}
        >
            <div className="flex h-full min-h-0 w-full flex-col">{children}</div>
        </div>
    );
}
