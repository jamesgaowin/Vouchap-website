"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ASSET_V } from "@/lib/landingAssets";
import { screenshotImage } from "@/lib/screenshotImage";

const V = ASSET_V;

const img = (path: string) => `/vouchap_landing_assets/${path}?v=${V}`;

/**
 * Two investor posters (16:9), scroll-snap:
 * 1) aim.link foundation → Vouchap tax vertical (firm ↔ client)
 * 2) AI last-mile + North American tax / compliance scale
 */
export default function ShowcaseSlides() {
    return (
        <main
            className="h-svh snap-y snap-mandatory overflow-y-scroll scroll-smooth pt-14"
            aria-label="Investor showcase posters"
        >
            {/* Poster 1 — aim.link base · Vouchap vertical · firm–client */}
            <ShowcaseSection ariaTitleId="poster-1-title">
                <SlideChrome tone="foundation">
                    <SlideHeader chip="Foundation" chipClass="text-violet-200" logoPriority showVouchapLockup />
                    <div className="relative z-[1] mt-2 flex min-h-0 flex-1 flex-col gap-2 sm:mt-3">
                        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4 lg:items-stretch">
                            <div className="showcase-hero-panel flex flex-col justify-center gap-2 lg:col-span-5">
                                <p className="showcase-lede text-[clamp(0.6rem,1vw,0.78rem)] text-violet-300">
                                    aim.link × Vouchap
                                </p>
                                <h1
                                    id="poster-1-title"
                                    className="showcase-hero-title text-[clamp(1.55rem,4.5vw,3.15rem)] leading-[1.05]"
                                >
                                    Shared architecture—tax collaboration as the vertical
                                </h1>
                                <p className="showcase-tagline text-[clamp(0.92rem,1.65vw,1.22rem)] leading-snug text-white/95">
                                    <strong className="text-white">aim.link</strong> is the unified base: segregated Spaces,
                                    multimodal workflow, semantic preprocessing.{" "}
                                    <strong className="text-white">Vouchap</strong> deploys that stack for North American tax—so
                                    firms and clients meet in one audit-minded loop, not a patchwork of tools.
                                </p>
                                <ul className="mt-1 space-y-1.5 border-t border-white/15 pt-3 text-[clamp(0.68rem,1.15vw,0.88rem)] leading-snug text-white/80">
                                    <li className="flex gap-2">
                                        <span className="text-violet-400">•</span>
                                        Same engine for engagements, CRM, portal, and catalog—low marginal cost per vertical.
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-violet-400">•</span>
                                        Firm ↔ client roles, tasks, and evidence on one foundation—built for recurring tax season.
                                    </li>
                                </ul>
                            </div>

                            <div className="flex min-h-0 flex-col gap-2 lg:col-span-7">
                                <figure className="relative min-h-[9rem] flex-[1.35] overflow-hidden rounded-xl border-2 border-white/30 bg-slate-950 shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
                                    <Image
                                        {...screenshotImage}
                                        src={img("web_firm_engagement.png")}
                                        alt="Firm tax engagement with shared firm and client tasks"
                                        fill
                                        priority
                                        className="object-contain object-center p-1 sm:p-2"
                                        sizes="(max-width: 1024px) 100vw, 58vw"
                                    />
                                    <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 to-transparent px-2 py-1.5 text-center text-[clamp(0.5rem,0.85vw,0.65rem)] font-semibold uppercase tracking-widest text-white/85">
                                        Firm ↔ client engagement
                                    </figcaption>
                                </figure>
                                <div className="grid min-h-0 shrink-0 grid-cols-3 gap-2 sm:gap-2.5 [height:clamp(6.5rem,22vh,10rem)]">
                                    <ThumbCaption
                                        src={img("web_firm_clients.png")}
                                        alt="Firm Clients CRM with assignees and status"
                                        caption="CRM"
                                    />
                                    <ThumbCaption
                                        src={img("web_secure_portal_invite.png")}
                                        alt="Branded Secure Portal invite for clients"
                                        caption="Portal"
                                    />
                                    <ThumbCaption
                                        src={img("web_firm_service_catalog.png")}
                                        alt="Firm Service Catalog published templates"
                                        caption="Catalog"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            {/* Poster 2 — AI last mile · market scale */}
            <ShowcaseSection ariaTitleId="poster-2-title">
                <SlideChrome tone="aimMarket">
                    <SlideHeader chip="AI · Market" chipClass="text-teal-200" showVouchapLockup />
                    <div className="relative z-[1] mt-2 flex min-h-0 flex-1 flex-col gap-2 sm:mt-3">
                        <div className="showcase-hero-panel shrink-0">
                            <p className="showcase-lede text-[clamp(0.6rem,1vw,0.78rem)] text-teal-300">Automation · TAM</p>
                            <h2
                                id="poster-2-title"
                                className="showcase-hero-title mt-1 text-[clamp(1.5rem,4.4vw,3.05rem)] leading-[1.06]"
                            >
                                AI at the filing last mile—in a massive North American lane
                            </h2>
                            <p className="showcase-tagline mt-2 text-[clamp(0.92rem,1.55vw,1.18rem)] leading-snug">
                                Beyond OCR: classify intent, attach work to the right task, flag gaps{" "}
                                <strong className="text-white">before</strong> preparer time burns. Non-discretionary compliance
                                spend exceeds <strong className="text-white">$160B</strong> across North America—mostly small firms
                                that need packaged AI, not bespoke R&amp;D.
                            </p>
                        </div>

                        <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
                            <StatTile label="NA envelope" value="$160B+" hint="Compliance services scale" />
                            <StatTile label="United States" value="$145.5B" hint="Industry-scale demand" />
                            <StatTile label="Canada (2024)" value="$30.3B CAD" hint="30,427 firms" />
                            <StatTile label="Micro firms (CA)" value="74.6%" hint="Under 5 staff" />
                        </div>

                        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                            <figure className="relative min-h-[8rem] overflow-hidden rounded-xl border-2 border-teal-500/25 bg-slate-950 shadow-[0_18px_56px_rgba(0,0,0,0.5)]">
                                <Image
                                    {...screenshotImage}
                                    src={img("web_tax_collaboration.png")}
                                    alt="Tax assistant routing documents to engagement tasks"
                                    fill
                                    className="object-contain object-center p-1 sm:p-2"
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                />
                                <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/88 to-transparent px-2 py-1 text-[clamp(0.5rem,0.82vw,0.62rem)] font-semibold uppercase tracking-wider text-teal-100/95">
                                    Intent → task routing
                                </figcaption>
                            </figure>
                            <figure className="relative min-h-[8rem] overflow-hidden rounded-xl border-2 border-amber-500/25 bg-slate-950 shadow-[0_18px_56px_rgba(0,0,0,0.5)]">
                                <Image
                                    {...screenshotImage}
                                    src={img("web_expenses.png")}
                                    alt="AI-assisted expense lines and structured categories"
                                    fill
                                    className="object-contain object-center p-1 sm:p-2"
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                />
                                <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/88 to-transparent px-2 py-1 text-[clamp(0.5rem,0.82vw,0.62rem)] font-semibold uppercase tracking-wider text-amber-100/95">
                                    Line-level substance
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            <footer className="snap-start flex min-h-[18vh] flex-col items-center justify-center gap-2 px-6 pb-10 pt-6 text-center text-[0.8125rem] leading-relaxed text-white/45">
                <p>Two posters · 16:9 · aim.link foundation &amp; AI + market · vouchap.com/showcase</p>
                <Link href="/" className="text-violet-300 underline-offset-4 hover:text-white hover:underline">
                    vouchap.com
                </Link>
            </footer>
        </main>
    );
}

function ThumbCaption({ src, alt, caption }: { src: string; alt: string; caption: string }) {
    return (
        <figure className="relative h-full min-h-0 w-full overflow-hidden rounded-lg border border-white/25 bg-slate-950 shadow-inner">
            <Image
                {...screenshotImage}
                src={src}
                alt={alt}
                fill
                className="object-contain object-center p-0.5"
                sizes="30vw"
            />
            <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 bg-black/70 py-0.5 text-center text-[0.55rem] font-bold uppercase tracking-wider text-white/90 sm:text-[0.6rem]">
                {caption}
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
    foundation:
        "from-[#080612] via-[#181038] to-[#040208] border-violet-500/25 shadow-[0_0_96px_rgba(124,58,237,0.22)]",
    aimMarket:
        "from-[#051015] via-[#0f2524] to-[#100805] border-teal-500/20 shadow-[0_0_88px_rgba(45,212,191,0.12)]",
} as const;

function SlideChrome({ tone, children }: { tone: keyof typeof toneStyles; children: ReactNode }) {
    return (
        <div
            className={`relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border bg-gradient-to-br p-[3%] sm:p-[3.5%] ${toneStyles[tone]}`}
        >
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-violet-500/[0.07] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-black/55 blur-3xl" />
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
                        className={`rounded-md border-2 border-white/25 bg-black/60 px-2.5 py-1 text-[clamp(0.58rem,1vw,0.75rem)] font-extrabold uppercase tracking-widest backdrop-blur-sm ${chipClass ?? "text-white"}`}
                    >
                        {chip}
                    </span>
                ) : null}
                <span className="hidden rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[clamp(0.52rem,0.92vw,0.64rem)] font-bold uppercase tracking-widest text-white/90 backdrop-blur-sm sm:inline-block">
                    Investor
                </span>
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

function StatTile({ label, value, hint }: { label: string; value: string; hint?: string }) {
    return (
        <div className="rounded-xl border border-teal-400/30 bg-black/55 px-2 py-2 backdrop-blur-sm sm:px-2.5 sm:py-2">
            <p className="text-[clamp(0.48rem,0.78vw,0.62rem)] font-extrabold uppercase tracking-wide text-teal-100/90">
                {label}
            </p>
            <p className="showcase-hero-title mt-0.5 text-[clamp(0.95rem,2.2vw,1.45rem)] leading-none tabular-nums">{value}</p>
            {hint ? (
                <p className="mt-0.5 text-[clamp(0.52rem,0.78vw,0.62rem)] leading-tight text-white/55">{hint}</p>
            ) : null}
        </div>
    );
}
