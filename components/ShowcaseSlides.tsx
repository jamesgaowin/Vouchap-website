"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Full-viewport slides, 16:9 poster canvas (1920×1080 baseline).
 * Optimized for venue rotation (~10s/slide): bold type, contrast panels, minimal copy.
 */
export default function ShowcaseSlides() {
    return (
        <main
            className="h-svh snap-y snap-mandatory overflow-y-scroll scroll-smooth pt-14"
            aria-label="Investor showcase posters"
        >
            {/* 1 — Firm–client CRM */}
            <ShowcaseSection ariaTitleId="slide-1-title">
                <SlideChrome tone="violet">
                    <SlideHeader logoPriority />
                    <div className="relative grid min-h-0 flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-[5%]">
                        <div className="showcase-text-panel order-2 lg:order-1">
                            <p className="showcase-lede text-[clamp(0.65rem,1.2vw,0.85rem)] text-violet-200">Vertical CRM</p>
                            <h1
                                id="slide-1-title"
                                className="showcase-title mt-2 text-[clamp(1.5rem,4.2vw,3.5rem)] leading-[1.06]"
                            >
                                Tax firms &amp; clients—one shared workspace
                            </h1>
                            <p className="showcase-body mt-4 text-[clamp(1rem,1.85vw,1.45rem)]">
                                <strong>Vouchap</strong> is the CRM for recurring tax engagements: branded intake, client lists, and
                                shared tasks—no more invoice chaos in email threads.
                            </p>
                        </div>
                        <div className="order-1 lg:order-2">
                            <SlideFigure
                                src="/vouchap_landing_assets/firm_client_details.png"
                                alt="Firm client profile with tax-year tags and assignee"
                                priority
                            />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            {/* 2 — AI last mile */}
            <ShowcaseSection ariaTitleId="slide-2-title">
                <SlideChrome tone="cyan">
                    <SlideHeader chip="AI" chipClass="text-cyan-200" />
                    <div className="relative grid min-h-0 flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-[5%]">
                        <div className="showcase-text-panel order-2 lg:order-1">
                            <p className="showcase-lede text-[clamp(0.65rem,1.2vw,0.85rem)] text-cyan-200">Intent, not just OCR</p>
                            <h2
                                id="slide-2-title"
                                className="showcase-title mt-2 text-[clamp(1.45rem,4vw,3.25rem)] leading-[1.06]"
                            >
                                The filing last mile—business substance in seconds
                            </h2>
                            <p className="showcase-body mt-4 text-[clamp(1rem,1.75vw,1.35rem)]">
                                AI reads receipts <strong>and</strong> intent: categories aligned to the client profile, gaps flagged
                                before the preparer sees the queue—more returns per senior hour.
                            </p>
                        </div>
                        <div className="order-1 lg:order-2">
                            <SlideFigure
                                src="/vouchap_landing_assets/client_upload_tasks.png"
                                alt="Client task checklist for tax documents"
                            />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            {/* 3 — Market */}
            <ShowcaseSection ariaTitleId="slide-3-title">
                <SlideChrome tone="amber">
                    <SlideHeader chip="Market" chipClass="text-amber-200" />
                    <div className="relative grid min-h-0 flex-1 grid-cols-1 items-stretch gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[4%]">
                        <div className="showcase-text-panel flex flex-col justify-center">
                            <p className="showcase-lede text-[clamp(0.65rem,1.2vw,0.85rem)] text-amber-200">North America</p>
                            <h2
                                id="slide-3-title"
                                className="showcase-title mt-2 text-[clamp(1.4rem,3.6vw,2.85rem)] leading-[1.08]"
                            >
                                Massive compliance spend—built for AI leverage
                            </h2>
                            <p className="showcase-body mt-3 text-[clamp(0.95rem,1.55vw,1.2rem)]">
                                Non-discretionary services; micro-firms dominate—ideal wedge for packaged AI.
                            </p>
                            <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-2">
                                <StatCard label="NA envelope" value="$160B+" />
                                <StatCard label="US market" value="$145.5B" />
                                <StatCard label="Canada ’24" value="$30.3B CAD" />
                                <StatCard label="CA micro firms" value="74.6%" sub="under 5 staff" />
                            </div>
                        </div>
                        <div className="flex min-h-0 items-center">
                            <SlideFigure src="/dashboard.png" alt="Firm workspace dashboard overview" />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            {/* 4 — aim.link platform */}
            <ShowcaseSection ariaTitleId="slide-4-title">
                <SlideChrome tone="platform">
                    <SlideHeader chip="Platform" chipClass="text-violet-200" />
                    <div className="relative grid min-h-0 flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-[5%]">
                        <div className="showcase-text-panel order-2 lg:order-1">
                            <p className="showcase-lede text-[clamp(0.65rem,1.2vw,0.85rem)] text-violet-200">aim.link</p>
                            <h2
                                id="slide-4-title"
                                className="showcase-title mt-2 text-[clamp(1.45rem,3.9vw,3.1rem)] leading-[1.06]"
                            >
                                One engine—Vouchap is the tax vertical
                            </h2>
                            <p className="showcase-body mt-4 text-[clamp(1rem,1.7vw,1.3rem)]">
                                Spaces, workflow, and semantic layers ship once; each new vertical reuses the stack—
                                <strong>lower marginal R&amp;D</strong>, faster revenue than point tools.
                            </p>
                            <ul className="showcase-body mt-4 space-y-2 text-[clamp(0.95rem,1.45vw,1.15rem)]">
                                <li className="flex gap-2">
                                    <span className="text-violet-300">●</span>
                                    Isolated firm/client data architecture
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-violet-300">●</span>
                                    Multimodal automation &amp; task fabric
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-violet-300">●</span>
                                    Policy-aware prompts for CRA / IRS workflows
                                </li>
                            </ul>
                        </div>
                        <div className="order-1 lg:order-2">
                            <SlideFigure
                                src="/vouchap_landing_assets/shared_tax_project_todo.png"
                                alt="Shared tax project board with firm and client tasks"
                            />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            {/* 5 — Tax filing marketplace */}
            <ShowcaseSection ariaTitleId="slide-5-title">
                <SlideChrome tone="marketplace">
                    <SlideHeader chip="Growth" chipClass="text-emerald-200" />
                    <div className="relative grid min-h-0 flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-[5%]">
                        <div className="showcase-text-panel order-2 lg:order-1">
                            <p className="showcase-lede text-[clamp(0.65rem,1.2vw,0.85rem)] text-emerald-200">
                                Tax filing marketplace
                            </p>
                            <h2
                                id="slide-5-title"
                                className="showcase-title mt-2 text-[clamp(1.45rem,3.9vw,3.1rem)] leading-[1.06]"
                            >
                                Publish templates—clients order filing in one click
                            </h2>
                            <p className="showcase-body mt-4 text-[clamp(1rem,1.7vw,1.3rem)]">
                                Firms publish <strong>service templates</strong> (scopes, bundles, pricing signals). Clients discover the
                                right offer and <strong>place an order</strong> for tax preparation—demand meets supply inside Vouchap,
                                not only through referrals.
                            </p>
                        </div>
                        <div className="order-1 lg:order-2">
                            <SlideFigure
                                src="/vouchap_landing_assets/secure_portal_invitation.png"
                                alt="Branded client invitation to firm portal and services"
                            />
                        </div>
                    </div>
                </SlideChrome>
            </ShowcaseSection>

            <footer className="snap-start flex min-h-[22vh] flex-col items-center justify-center gap-2 px-6 pb-12 pt-6 text-center text-sm text-white/50">
                <p>16:9 poster frames · five slides · vouchap.com/showcase</p>
                <Link href="/" className="text-violet-300 underline-offset-4 hover:text-white hover:underline">
                    vouchap.com
                </Link>
            </footer>
        </main>
    );
}

function ShowcaseSection({
    children,
    ariaTitleId,
}: {
    children: ReactNode;
    ariaTitleId: string;
}) {
    return (
        <section
            className="snap-start snap-always flex min-h-[calc(100svh-3.5rem)] items-center justify-center px-3 py-6 sm:px-6"
            aria-labelledby={ariaTitleId}
        >
            <PosterFrame>{children}</PosterFrame>
        </section>
    );
}

const toneStyles = {
    violet: "from-[#1a0a2e] via-[#2d1b4e] to-[#0f172a] border-white/10 shadow-[0_0_80px_rgba(124,58,237,0.22)]",
    cyan: "from-[#0a1828] via-[#0f2847] to-[#050f18] border-cyan-500/25 shadow-[0_0_70px_rgba(34,211,238,0.14)]",
    amber: "from-[#1a1410] via-[#2a2218] to-[#0c0906] border-amber-500/20 shadow-[0_0_72px_rgba(245,158,11,0.1)]",
    platform:
        "from-[#12081f] via-[#1e1035] to-[#07040c] border-violet-400/22 shadow-[0_0_88px_rgba(167,139,250,0.16)]",
    marketplace:
        "from-[#061a14] via-[#0f2922] to-[#050a08] border-emerald-500/25 shadow-[0_0_80px_rgba(52,211,153,0.12)]",
} as const;

function SlideChrome({
    tone,
    children,
}: {
    tone: keyof typeof toneStyles;
    children: ReactNode;
}) {
    return (
        <div
            className={`relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border bg-gradient-to-br p-[4%] ${toneStyles[tone]}`}
        >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-black/40 blur-3xl" />
            {children}
        </div>
    );
}

function SlideHeader({
    chip,
    chipClass,
    logoPriority,
}: {
    chip?: string;
    chipClass?: string;
    logoPriority?: boolean;
}) {
    return (
        <div className="relative z-[1] flex shrink-0 flex-wrap items-center justify-between gap-3">
            <Image
                src="/partner-aimlink-dark.png"
                alt="aim.link"
                width={200}
                height={48}
                className="h-9 w-auto object-contain brightness-110 sm:h-11"
                priority={logoPriority}
            />
            <div className="flex flex-wrap items-center gap-2">
                {chip ? (
                    <span
                        className={`rounded-md border border-white/20 bg-black/45 px-2.5 py-1 text-[clamp(0.65rem,1.15vw,0.8rem)] font-bold uppercase tracking-widest backdrop-blur-sm ${chipClass ?? "text-white/90"}`}
                    >
                        {chip}
                    </span>
                ) : null}
                <span className="hidden rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[clamp(0.55rem,1vw,0.72rem)] font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm sm:inline-block">
                    Investor showcase
                </span>
            </div>
        </div>
    );
}

function SlideFigure({
    src,
    alt,
    priority,
}: {
    src: string;
    alt: string;
    priority?: boolean;
}) {
    return (
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-white/25 shadow-[0_16px_56px_rgba(0,0,0,0.5)] lg:aspect-[16/10]">
            <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                className="object-cover object-top"
                sizes="(max-width: 1024px) 96vw, 42vw"
            />
        </div>
    );
}

function PosterFrame({ children }: { children: ReactNode }) {
    return (
        <div
            className="flex w-[min(100vw-1rem,calc((100svh-5.5rem)*16/9))] shrink-0 items-center justify-center"
            style={{ aspectRatio: "16 / 9" }}
        >
            <div className="flex h-full min-h-0 w-full flex-col">{children}</div>
        </div>
    );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
    return (
        <div className="rounded-xl border border-amber-400/25 bg-black/55 p-3 backdrop-blur-sm sm:p-3.5">
            <p className="text-[clamp(0.55rem,1vw,0.72rem)] font-bold uppercase tracking-wide text-amber-100/90">{label}</p>
            <p className="showcase-title mt-1 text-[clamp(1.15rem,2.6vw,1.85rem)] tabular-nums">{value}</p>
            {sub ? <p className="showcase-body mt-0.5 text-[clamp(0.6rem,0.95vw,0.75rem)] text-white/80">{sub}</p> : null}
        </div>
    );
}
