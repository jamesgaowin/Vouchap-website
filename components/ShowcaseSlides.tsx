"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ASSET_V } from "@/lib/landingAssets";
import { screenshotImage } from "@/lib/screenshotImage";

const V = ASSET_V;
const img = (path: string) => `/vouchap_landing_assets/${path}?v=${V}`;

/** `public/logo.png` — transparent PNG, no background fill in layout. Bump cache when file is replaced. */
const VOUCHAP_LOGO_MARK = "/logo.png";
const VOUCHAP_LOGO_V = "20260501b";

/** Poster QR — scan to open mail client for jamesgao@aim.link */
const SHOWCASE_QR_MAILTO = "mailto:jamesgao@aim.link";

/** Poster footer — platform (centered inside card) */
const SHOWCASE_PLATFORM_URL = "https://platform.vouchap.com/";

/** Same fallbacks as `app/client-join/page.tsx` — override via NEXT_PUBLIC_* */
const APP_STORE_URL =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_APP_STORE_URL) ||
    "https://apps.apple.com/app/vouchap";

const PLAY_STORE_URL =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PLAY_STORE_URL) ||
    "https://play.google.com/store/apps";

const COPY = {
    /** Core strategy — implementation & value (primary headline) */
    titleEn: "AI Implementation: Solving the Last Mile of Tax Filing Collaboration",
    /** Technical substrate — brand written lowercase: aim.link */
    subtitleLead:
        "Based on aim.link — The Intelligent Collaborative Infrastructure — in tax filing collaboration scenarios.",
    pillars: [
        {
            phaseEn: "Foundation",
            name: "aim.link",
            lineEn: "Intelligent collaborative infrastructure — the base everything runs on.",
        },
        {
            phaseEn: "Application",
            name: "Vouchap",
            lineEn: "AI-driven tax portal for firms and clients, native to that stack.",
        },
        {
            phaseEn: "Innovation",
            name: "The Last Mile Re-engineered",
            lineEn: "Solving the final mile of tax coordination with AI.",
        },
    ],
    tamHead: "Total Addressable Market (TAM): $175.8B+",
    tamLine: "USA: $145.5B | Canada: $30.3B",
    tamNote: "(Based on IBISWorld & Statista Tax Services Analytics)",
} as const;

/**
 * Investor poster — “Power & Implementation” dual-core:
 * deep navy + aurora green / tech blue; right column = three stacked layers (no framed “aim.link OS” plate).
 * Brand token “aim.link” is always lowercase in copy.
 * Top: aim.link header + centered Vouchap hero; right: shots + compact trapezoid plinth (half-scale logos).
 */
export default function ShowcaseSlides() {
    const [posterPointerInside, setPosterPointerInside] = useState(false);

    return (
        <main className="flex min-h-[100svh] snap-start flex-col items-center justify-center overflow-y-auto px-3 py-4 sm:px-6 sm:py-8" aria-labelledby="showcase-main-title-en">
            <section className="flex w-full flex-1 flex-col items-center justify-center" aria-label="Dual-core investor poster">
                <PosterFrame>
                    <div
                        role="presentation"
                        onMouseEnter={() => setPosterPointerInside(true)}
                        onMouseLeave={() => setPosterPointerInside(false)}
                        onTouchStartCapture={() => setPosterPointerInside(true)}
                        className="showcase-dualcore-bg relative flex h-full min-h-0 w-full flex-col overflow-visible rounded-[1.25rem] border border-sky-500/10 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.75)] sm:rounded-[1.75rem]"
                    >
                        {/* Soft vignette + breathing room */}
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(255,255,255,0.04),transparent_60%)]" />

                        <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-1.5 overflow-visible px-[4%] pb-[4%] pt-2 sm:gap-3 sm:px-[5%] sm:pb-[5%] sm:pt-2.5 lg:gap-4">
                            {/* Top row — aim.link left (nudged further left); close → home on top-right when pointer on poster */}
                            <header className="-mb-2.5 flex w-full shrink-0 items-start justify-between gap-3 pt-2.5 sm:-mb-3 sm:pt-3">
                                <div className="-translate-x-2 shrink-0 sm:-translate-x-3 md:-translate-x-4">
                                    <Image
                                        src="/partner-aimlink-dark.png"
                                        alt="aim.link"
                                        width={200}
                                        height={48}
                                        className="h-6 w-auto object-contain opacity-90 sm:h-8"
                                        priority
                                    />
                                </div>
                                <Link
                                    href="/"
                                    aria-label="Close and return to site home"
                                    tabIndex={posterPointerInside ? 0 : -1}
                                    className={`inline-flex h-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-white/[0.06] text-white/90 shadow-sm transition-[max-width,opacity,transform,padding,border-color] duration-200 hover:bg-white/12 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:h-9 ${
                                        posterPointerInside
                                            ? "pointer-events-auto max-w-[3rem] translate-x-0 px-2 opacity-100 sm:max-w-[3rem] sm:px-2.5"
                                            : "pointer-events-none max-w-0 translate-x-2 border-transparent px-0 opacity-0"
                                    }`}
                                >
                                    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                                        <path d="M18 6L6 18" />
                                        <path d="M6 6l12 12" />
                                    </svg>
                                </Link>
                            </header>

                            {/* Centered Vouchap lockup (hero) — keep at top; trapezoid uses smaller duplicate */}
                            <div className="flex shrink-0 justify-center pt-0">
                                <div className="flex items-center gap-3 sm:gap-4 lg:gap-5">
                                    <Image
                                        src={`${VOUCHAP_LOGO_MARK}?v=${VOUCHAP_LOGO_V}`}
                                        alt="Vouchap"
                                        width={128}
                                        height={128}
                                        className="h-[4.25rem] w-auto shrink-0 object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:h-[4.75rem] lg:h-[5.25rem]"
                                        priority
                                    />
                                    <span
                                        className="font-poppins font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-[#c4b5fd] to-[#7c3aed]"
                                        style={{ fontSize: "clamp(1.75rem, 5vw, 3.1rem)" }}
                                    >
                                        Vouchap
                                    </span>
                                </div>
                            </div>

                            {/* Main headline — primary slogan */}
                            <div className="shrink-0 px-1 text-center">
                                <h1
                                    id="showcase-main-title-en"
                                    className="text-balance font-bold leading-[1.12] text-white"
                                    style={{ fontSize: "clamp(1.25rem, 3.6vw, 2.35rem)" }}
                                >
                                    {COPY.titleEn}
                                </h1>
                            </div>

                            {/* Secondary line — infrastructure (single line; scroll horizontally on narrow viewports) */}
                            <div className="shrink-0 border-y border-white/[0.06] py-3 text-center sm:py-4">
                                <div className="overflow-x-auto px-1">
                                    <p
                                        className="mx-auto w-max whitespace-nowrap font-medium leading-snug text-sky-100/90"
                                        style={{ fontSize: "clamp(0.78rem, 1.45vw, 1.05rem)" }}
                                    >
                                        {COPY.subtitleLead}
                                    </p>
                                </div>
                            </div>

                            {/* Mid: trilogy + product strip */}
                            <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
                                {/* Shift trilogy column down; pb clears overlap with TAM row below on lg */}
                                <div className="flex flex-col justify-center gap-4 pb-12 pt-6 sm:pb-14 sm:pt-8 lg:col-span-5 lg:pb-16 lg:pt-10">
                                    {COPY.pillars.map((p) => {
                                        const isBrand = p.name === "aim.link" || p.name === "Vouchap";
                                        return (
                                            <div key={p.phaseEn} className="space-y-1.5 border-l-2 border-emerald-400/35 pl-4">
                                                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-sky-300/70">{p.phaseEn}</p>
                                                <p
                                                    className={
                                                        isBrand
                                                            ? "font-extrabold tracking-tight text-white"
                                                            : "text-[0.95rem] font-semibold text-white sm:text-base"
                                                    }
                                                    style={
                                                        isBrand
                                                            ? { fontSize: "clamp(1.2rem, 2.75vw, 1.9rem)", lineHeight: 1.15 }
                                                            : undefined
                                                    }
                                                >
                                                    {p.name}
                                                </p>
                                                <p className="text-[0.82rem] leading-snug text-emerald-100/85 sm:text-[0.88rem]">{p.lineEn}</p>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Less pt = shots + trapezoids sit higher (do not shrink column width — breaks 3-up row) */}
                                <div className="relative flex min-h-[16rem] flex-col justify-start overflow-visible pt-6 sm:pt-8 lg:col-span-7 lg:min-h-0 lg:pt-10">
                                    <ShowcaseTripleStack />
                                </div>
                            </div>

                            {/* Flow gap between mid grid and TAM — nudge TAM / total block downward */}
                            <div className="h-40 w-full shrink-0 sm:h-44 lg:h-48" aria-hidden />

                            {/* TAM + platform: mt-auto pins block to card bottom like before; spacer above stays small */}
                            <div className="mt-auto flex w-full shrink-0 flex-col">
                                <div className="relative z-[2] mt-12 flex min-h-0 shrink-0 flex-col gap-3 overflow-visible border-t border-white/[0.06] pt-16 pb-2 sm:mt-14 sm:flex-row sm:items-end sm:justify-between sm:gap-5 sm:pt-[4.25rem] sm:pb-3 lg:mt-16 lg:pt-[4.75rem]">
                                    <div className="max-w-xl space-y-1.5 pr-0 sm:pr-36">
                                        {/* ~1.3× vs prior 0.8/0.9 / 0.75/0.82 / 0.7 rem */}
                                        <p className="text-[1.04rem] font-semibold tracking-wide text-white sm:text-[1.17rem]">{COPY.tamHead}</p>
                                        <p className="font-mono text-[0.975rem] tabular-nums text-emerald-200/90 sm:text-[1.065rem]">{COPY.tamLine}</p>
                                        <div className="max-w-full overflow-x-auto">
                                            <p className="whitespace-nowrap text-[0.91rem] italic text-white/35">{COPY.tamNote}</p>
                                        </div>
                                    </div>
                                    <ShowcaseEmailQr className="translate-y-[4rem] sm:absolute sm:bottom-0 sm:right-0 sm:z-10 sm:translate-y-[7rem]" />
                                </div>

                                <div className="relative z-[12] flex shrink-0 flex-col items-center px-2 pb-3 pt-3 translate-y-2 sm:pb-4 sm:pt-4 sm:translate-y-4">
                                    <a
                                        href={SHOWCASE_PLATFORM_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-mono text-[0.95rem] text-emerald-300/90 underline-offset-4 hover:text-white hover:underline sm:text-[1.05rem] lg:text-[1.1rem]"
                                    >
                                        {SHOWCASE_PLATFORM_URL}
                                    </a>
                                    <ShowcaseStoreBadges />
                                </div>
                            </div>
                        </div>
                    </div>
                </PosterFrame>
            </section>
        </main>
    );
}

/** Intrinsic PNG dimensions — width scales with fixed row height via aspect ratio */
const SHOTS = [
    {
        src: img("web_firm_engagement.png"),
        alt: "Firm engagement workspace",
        /** Actual asset: 1024×632 landscape — must match file or frame/object-fit mis-scales vs portraits */
        intrinsicW: 1024,
        intrinsicH: 632,
    },
    {
        src: img("web_secure_portal_invite.png"),
        alt: "Secure client portal invite",
        intrinsicW: 550,
        intrinsicH: 1024,
    },
    {
        src: img("web_cody_assistant.png"),
        alt: "Cody AI assistant",
        intrinsicW: 504,
        intrinsicH: 1024,
    },
] as const;

/** Shots row + two-tier trapezoid plinth (perspective): upper Vouchap, lower aim.link */
function ShowcaseTripleStack() {
    /** Single row height for all three shots — children stretch + image h-full for equal rendered height */
    const shotRowHeight = "h-[11.1rem] min-h-0 sm:h-[13.8rem] lg:h-[15.9rem]";

    return (
        <div className="flex h-full w-full min-w-0 flex-col items-stretch justify-start gap-0 pb-2">
            {/* Screenshots — one row, shared height; each frame width = intrinsic aspect × height */}
            <div
                className={`flex min-h-0 w-full min-w-0 shrink-0 flex-row flex-nowrap items-stretch justify-center gap-1.5 overflow-x-auto sm:gap-2 ${shotRowHeight}`}
            >
                {SHOTS.map((s, i) => (
                    <RatioScreenshot
                        key={s.src}
                        src={s.src}
                        alt={s.alt}
                        intrinsicW={s.intrinsicW}
                        intrinsicH={s.intrinsicH}
                        priority={i === 0}
                    />
                ))}
            </div>

            {/* Two stacked trapezoids — directly under shots; shrink-0 avoids flex compression */}
            <div
                className="relative flex w-full shrink-0 flex-col items-center gap-0 pb-5 pt-0 sm:pb-6"
                style={{ perspective: "520px", perspectiveOrigin: "50% 0%" }}
            >
                {/* Upper tier — Vouchap lockup */}
                <div
                    className="showcase-trapezoid-tier relative z-[2] flex w-full max-w-[96%] transform-gpu flex-col items-center justify-center px-3 pb-2.5 pt-3 sm:px-5 sm:pb-3 sm:pt-3.5"
                    style={{
                        clipPath: "polygon(2.5% 0, 97.5% 0, 92% 100%, 8% 100%)",
                        transform: "rotateX(22deg) translateZ(0)",
                        transformOrigin: "50% 0",
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden",
                    }}
                >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cyan-500/[0.06] via-transparent to-sky-400/[0.05]" />
                    <div className="relative flex flex-row items-center justify-center gap-1.5 sm:gap-2">
                        <Image
                            src={`${VOUCHAP_LOGO_MARK}?v=${VOUCHAP_LOGO_V}`}
                            alt="Vouchap"
                            width={128}
                            height={128}
                            className="h-[1.625rem] w-auto shrink-0 object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:h-[1.9rem] lg:h-[2.1rem]"
                        />
                        <span
                            className="font-poppins font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-[#c4b5fd] to-[#7c3aed]"
                            style={{ fontSize: "clamp(0.7rem, 2.1vw, 1.35rem)" }}
                        >
                            Vouchap
                        </span>
                    </div>
                </div>

                {/* Lower tier — aim.link (narrower, deeper tilt) */}
                <div
                    className="showcase-trapezoid-tier showcase-trapezoid-tier--lower relative z-[1] mt-3 flex w-full max-w-[70%] transform-gpu flex-col items-center justify-center px-3 pb-2 pt-2.5 sm:mt-4 sm:max-w-[64%] sm:pb-2.5 sm:pt-3"
                    style={{
                        clipPath: "polygon(4% 0, 96% 0, 87% 100%, 13% 100%)",
                        transform: "rotateX(32deg) translateZ(-12px)",
                        transformOrigin: "50% 0",
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden",
                    }}
                >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-cyan-500/[0.06]" />
                    <div className="relative flex justify-center">
                        <Image
                            src="/partner-aimlink-dark.png"
                            alt="aim.link"
                            width={300}
                            height={70}
                            className="h-5 w-auto object-contain opacity-[0.97] sm:h-6"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

/** Frame height = row height (same for all shots); frame width = intrinsic aspect × height. Image uses object-fit contain — no crop, no stretch. */
function RatioScreenshot({
    src,
    alt,
    intrinsicW,
    intrinsicH,
    priority,
}: {
    src: string;
    alt: string;
    intrinsicW: number;
    intrinsicH: number;
    priority?: boolean;
}) {
    return (
        <div
            className="flex h-full w-auto shrink-0 items-center justify-center overflow-hidden rounded-xl bg-black/15 shadow-[0_22px_48px_-12px_rgba(0,0,0,0.72)]"
            style={{ aspectRatio: `${intrinsicW} / ${intrinsicH}` }}
        >
            <Image
                {...screenshotImage}
                src={src}
                alt={alt}
                width={intrinsicW}
                height={intrinsicH}
                priority={priority}
                className="max-h-full max-w-full object-contain object-center"
            />
        </div>
    );
}

/** App Store / Google Play chips — SVG + label pattern aligned with `client-join` */
function ShowcaseStoreBadges() {
    return (
        <div className="mt-3 flex flex-row flex-wrap items-center justify-center gap-2.5 sm:mt-4 sm:gap-3">
            <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.07] px-3 text-xs font-medium text-white/90 shadow-sm transition-colors hover:border-white/25 hover:bg-white/12 hover:text-white"
            >
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <span>App Store</span>
            </a>
            <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.07] px-3 text-xs font-medium text-white/90 shadow-sm transition-colors hover:border-white/25 hover:bg-white/12 hover:text-white"
            >
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302-8.636-8.634z" />
                </svg>
                <span>Google Play</span>
            </a>
        </div>
    );
}

function ShowcaseEmailQr({ className }: { className?: string }) {
    /** Raster ~1.5× prior 120 — matches visual `scale-[1.5]` for crisp modules */
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=4&data=${encodeURIComponent(SHOWCASE_QR_MAILTO)}`;
    return (
        <div className={`flex w-[168px] flex-col items-center gap-2 overflow-visible ${className ?? ""}`}>
            {/* Layout column = scaled QR width (168px); img footprint stays 112×112 for poster layout */}
            <div className="relative flex h-[112px] w-full shrink-0 items-end justify-center overflow-visible">
                <img
                    src={qrSrc}
                    alt="QR code: compose email to jamesgao@aim.link"
                    width={112}
                    height={112}
                    className="size-[112px] origin-bottom scale-[1.5] rounded-md bg-white p-1.5 opacity-95"
                />
            </div>
            <p className="w-full text-center text-[0.72rem] font-medium leading-snug text-white/45 sm:text-[0.78rem]">
                Scan to email and discuss
            </p>
        </div>
    );
}

function PosterFrame({ children }: { children: ReactNode }) {
    /** Full-bleed showcase: no fixed chrome — max width from viewport minus page padding (~py-4 sm:py-8). */
    return (
        <div className="flex w-full max-w-[min(100vw-1.5rem,calc((100svh-5rem)*16/9))] shrink-0 flex-col justify-center sm:[aspect-ratio:16/9]">
            <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col sm:h-full">{children}</div>
        </div>
    );
}
