"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ASSET_V } from "@/lib/landingAssets";
import { screenshotImage } from "@/lib/screenshotImage";

const V = ASSET_V;

/**
 * Full-viewport 16:9 posters. Each slide is intentionally standalone—usable alone for venue rotation (~10s)
 * or when organizers adopt only 2–3 frames.
 */
export default function ShowcaseSlides() {
    return (
        <main
            className="h-svh snap-y snap-mandatory overflow-y-scroll scroll-smooth pt-14"
            aria-label="Investor showcase posters"
        >
            {/* 1 — Firm–client CRM (complete poster) */}
            <ShowcaseSection ariaTitleId="slide-1-title">
                <SlideChrome tone="violet">
                    <SlideHeader logoPriority showVouchapLockup />
                    <PosterStack>
                        <div className="showcase-hero-panel shrink-0">
                            <p className="showcase-lede text-[clamp(0.65rem,1.15vw,0.8rem)] text-violet-200">Tax CRM</p>
                            <h1 id="slide-1-title" className="showcase-hero-title mt-1 sm:mt-2">
                                One workspace for your firm and every client
                            </h1>
                            <p className="showcase-tagline mt-2 text-violet-50/95 sm:mt-3">
                                Branded intake, client roster, shared tasks—built for recurring tax season, not generic sales CRM.
                            </p>
                        </div>
                            <SlideFigure
                                src={`/vouchap_landing_assets/web_firm_clients.png?v=${V}`}
                                alt="Firm Clients workspace with Cody client assistant"
                                priority
                            />
                    </PosterStack>
                </SlideChrome>
            </ShowcaseSection>

            {/* 2 — AI last mile */}
            <ShowcaseSection ariaTitleId="slide-2-title">
                <SlideChrome tone="cyan">
                    <SlideHeader chip="AI" chipClass="text-cyan-200" showVouchapLockup />
                    <PosterStack>
                        <div className="showcase-hero-panel shrink-0">
                            <p className="showcase-lede text-[clamp(0.65rem,1.15vw,0.8rem)] text-cyan-200">Intent layer</p>
                            <h2 id="slide-2-title" className="showcase-hero-title mt-1 sm:mt-2">
                                AI closes the filing last mile—not just OCR
                            </h2>
                            <p className="showcase-tagline mt-2 text-cyan-50/95 sm:mt-3">
                                Understands expense substance, checks what is missing, routes work before it hits the preparer queue.
                            </p>
                        </div>
                        <SlideFigure
                            src={`/vouchap_landing_assets/web_tax_collaboration.png?v=${V}`}
                            alt="Tax engagement with Tina assistant classifying documents into tasks"
                        />
                    </PosterStack>
                </SlideChrome>
            </ShowcaseSection>

            {/* 3 — Market */}
            <ShowcaseSection ariaTitleId="slide-3-title">
                <SlideChrome tone="amber">
                    <SlideHeader chip="Market" chipClass="text-amber-200" showVouchapLockup />
                    <PosterStack>
                        <div className="showcase-hero-panel shrink-0">
                            <p className="showcase-lede text-[clamp(0.65rem,1.15vw,0.8rem)] text-amber-200">North America</p>
                            <h2 id="slide-3-title" className="showcase-hero-title mt-1 sm:mt-2">
                                A $160B+ compliance arena—micro-firms need packaged AI
                            </h2>
                            <p className="showcase-tagline mt-2 text-amber-50/95 sm:mt-3">
                                Mandatory, recurring spend; most practices are small teams—ideal wedge for Vouchap.
                            </p>
                            <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3 md:grid-cols-4">
                                <StatTile label="NA scale" value="$160B+" />
                                <StatTile label="US" value="$145.5B" />
                                <StatTile label="Canada ’24" value="$30.3B" />
                                <StatTile label="CA micro" value="74.6%" sub="Under 5 staff" />
                            </div>
                        </div>
                        <SlideFigure
                            src={`/vouchap_landing_assets/web_firm_insights.png?v=${V}`}
                            alt="Firm Insights analytics dashboard"
                        />
                    </PosterStack>
                </SlideChrome>
            </ShowcaseSection>

            {/* 4 — aim.link platform */}
            <ShowcaseSection ariaTitleId="slide-4-title">
                <SlideChrome tone="platform">
                    <SlideHeader chip="Platform" chipClass="text-violet-200" showVouchapLockup />
                    <PosterStack>
                        <div className="showcase-hero-panel shrink-0">
                            <p className="showcase-lede text-[clamp(0.65rem,1.15vw,0.8rem)] text-violet-200">aim.link engine</p>
                            <h2 id="slide-4-title" className="showcase-hero-title mt-1 sm:mt-2">
                                Ship the stack once—launch every vertical faster
                            </h2>
                            <p className="showcase-tagline mt-2 text-violet-50/95 sm:mt-3">
                                Spaces, workflow, semantic AI: Vouchap is tax today; the same core amortizes R&amp;D for the next industry.
                            </p>
                        </div>
                        <SlideFigure
                            src={`/vouchap_landing_assets/web_firm_engagement.png?v=${V}`}
                            alt="Firm tax engagement with shared todos and Tina assistant"
                        />
                    </PosterStack>
                </SlideChrome>
            </ShowcaseSection>

            {/* 5 — Service marketplace (product screenshot) */}
            <ShowcaseSection ariaTitleId="slide-5-title">
                <SlideChrome tone="marketplace">
                    <SlideHeader chip="Marketplace" chipClass="text-emerald-200" showVouchapLockup />
                    <PosterStack>
                        <div className="showcase-hero-panel shrink-0">
                            <p className="showcase-lede text-[clamp(0.65rem,1.15vw,0.8rem)] text-emerald-200">
                                Service Marketplace
                            </p>
                            <h2 id="slide-5-title" className="showcase-hero-title mt-1 sm:mt-2">
                                Firms publish SKUs—clients order filing like a product
                            </h2>
                            <p className="showcase-tagline mt-2 text-emerald-50/95 sm:mt-3">
                                USA &amp; Canada templates (1040, T1, T2, 1120-S…), discoverable in-app—demand meets supply inside Vouchap.
                            </p>
                        </div>
                        <SlideFigure
                            src={`/vouchap_landing_assets/web_tax_filing_marketplace.png?v=${V}`}
                            alt="Service Marketplace browsing published firm tax services"
                            objectFit="contain"
                        />
                    </PosterStack>
                </SlideChrome>
            </ShowcaseSection>

            <footer className="snap-start flex min-h-[20vh] flex-col items-center justify-center gap-2 px-6 pb-12 pt-6 text-center text-[0.8125rem] leading-relaxed text-white/45">
                <p>
                    Each slide is self-contained (pick any 2–3 for the organizer). 16:9 · vouchap.com/showcase
                </p>
                <Link href="/" className="text-violet-300 underline-offset-4 hover:text-white hover:underline">
                    vouchap.com
                </Link>
            </footer>
        </main>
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

function PosterStack({ children }: { children: ReactNode }) {
    return (
        <div className="relative z-[1] mt-2 flex min-h-0 flex-1 flex-col gap-2 sm:mt-3 sm:gap-3">{children}</div>
    );
}

const toneStyles = {
    violet: "from-[#12081f] via-[#231047] to-[#07050f] border-white/15 shadow-[0_0_88px_rgba(124,58,237,0.28)]",
    cyan: "from-[#061520] via-[#0c2842] to-[#030810] border-cyan-400/20 shadow-[0_0_80px_rgba(34,211,238,0.18)]",
    amber: "from-[#140f0a] via-[#241c12] to-[#080604] border-amber-400/22 shadow-[0_0_78px_rgba(245,158,11,0.14)]",
    platform:
        "from-[#0e0618] via-[#1a0f32] to-[#040208] border-violet-400/25 shadow-[0_0_92px_rgba(167,139,250,0.22)]",
    marketplace:
        "from-[#051510] via-[#0d221c] to-[#030807] border-emerald-400/22 shadow-[0_0_84px_rgba(52,211,153,0.16)]",
} as const;

function SlideChrome({ tone, children }: { tone: keyof typeof toneStyles; children: ReactNode }) {
    return (
        <div
            className={`relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border bg-gradient-to-br p-[3%] sm:p-[3.5%] ${toneStyles[tone]}`}
        >
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-white/[0.06] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-black/50 blur-3xl" />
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
                    className="h-8 w-auto shrink-0 object-contain brightness-110 sm:h-10"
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
                                className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
                            />
                            <span className="font-poppins text-base font-bold tracking-tight text-white sm:text-lg">
                                Vouchap
                            </span>
                        </div>
                    </>
                ) : null}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
                {chip ? (
                    <span
                        className={`rounded-md border-2 border-white/25 bg-black/60 px-2.5 py-1 text-[clamp(0.6rem,1.1vw,0.78rem)] font-extrabold uppercase tracking-widest backdrop-blur-sm ${chipClass ?? "text-white"}`}
                    >
                        {chip}
                    </span>
                ) : null}
                <span className="hidden rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[clamp(0.55rem,0.95vw,0.65rem)] font-bold uppercase tracking-widest text-white/90 backdrop-blur-sm sm:inline-block">
                    Investor
                </span>
            </div>
        </div>
    );
}

function SlideFigure({
    src,
    alt,
    priority,
    /** Default contain: no crop/stretch; letterbox on 16:9 frame */
    objectFit = "contain",
}: {
    src: string;
    alt: string;
    priority?: boolean;
    objectFit?: "cover" | "contain";
}) {
    return (
        <div
            className={`relative min-h-[11rem] flex-1 overflow-hidden rounded-xl border-2 border-white/35 shadow-[0_24px_72px_rgba(0,0,0,0.6)] sm:min-h-[13rem] ${objectFit === "contain" ? "bg-slate-950" : "bg-black/40"}`}
        >
            <Image
                {...screenshotImage}
                src={src}
                alt={alt}
                fill
                priority={priority}
                className={
                    objectFit === "contain"
                        ? "object-contain object-center p-1 sm:p-2"
                        : "object-cover object-top"
                }
                sizes="(max-width: 1024px) 100vw, min(56vw, 1920px)"
            />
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

function StatTile({ label, value, sub }: { label: string; value: string; sub?: string }) {
    return (
        <div className="rounded-xl border-2 border-amber-400/35 bg-black/60 px-2.5 py-2 backdrop-blur-sm sm:px-3 sm:py-2.5">
            <p className="text-[clamp(0.5rem,0.85vw,0.65rem)] font-extrabold uppercase tracking-wide text-amber-100">
                {label}
            </p>
            <p className="showcase-hero-title mt-0.5 text-[clamp(1rem,2.4vw,1.75rem)] leading-none tabular-nums">
                {value}
            </p>
            {sub ? (
                <p className="showcase-tagline mt-0.5 text-[clamp(0.55rem,0.85vw,0.68rem)] text-amber-100/90">{sub}</p>
            ) : null}
        </div>
    );
}
