"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Full-viewport slides sized to 16:9 poster canvas (1920×1080 design baseline).
 * Each slide repeats all four investor themes with a different visual center.
 */
export default function ShowcaseSlides() {
    return (
        <main
            className="h-svh snap-y snap-mandatory overflow-y-scroll scroll-smooth pt-14"
            aria-label="Investor showcase posters"
        >
            {/* Slide 1 — Center: Firm–client CRM */}
            <section
                className="snap-start snap-always flex min-h-[calc(100svh-3.5rem)] items-center justify-center px-4 py-8 sm:px-8"
                aria-labelledby="slide-1-title"
            >
                <PosterFrame>
                    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#1a0a2e] via-[#2d1b4e] to-[#0f172a] p-[4.5%] shadow-[0_0_80px_rgba(124,58,237,0.25)]">
                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-fuchsia-500/15 blur-3xl" />

                        <div className="relative flex shrink-0 items-start justify-between gap-4">
                            <Image
                                src="/partner-aimlink-dark.png"
                                alt="aim.link"
                                width={200}
                                height={48}
                                className="h-9 w-auto object-contain brightness-110 sm:h-11"
                                priority
                            />
                            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[clamp(0.55rem,1.1vw,0.75rem)] font-semibold uppercase tracking-widest text-violet-200/90">
                                Confidential — investor preview
                            </span>
                        </div>

                        <div className="relative mt-[5%] flex flex-1 flex-col justify-center">
                            <p className="text-[clamp(0.65rem,1.2vw,0.85rem)] font-semibold uppercase tracking-[0.2em] text-violet-300/90">
                                Vertical product
                            </p>
                            <h1
                                id="slide-1-title"
                                className="mt-2 max-w-[95%] text-[clamp(1.75rem,4.8vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-balance"
                            >
                                The CRM where tax firms and clients actually collaborate
                            </h1>
                            <p className="mt-[3.5%] max-w-[92%] text-[clamp(0.9rem,1.65vw,1.35rem)] leading-snug text-white/85 text-pretty">
                                <strong className="text-white">Vouchap</strong> is an AI-native workspace for North American tax and
                                accounting practices: branded client onboarding, shared tasks, and audit-minded document flow—so
                                engagement scales without inbox chaos.
                            </p>
                        </div>

                        <InvestorQuad className="relative mt-auto" emphasis="crm" />
                    </div>
                </PosterFrame>
            </section>

            {/* Slide 2 — Center: AI last mile + intent */}
            <section
                className="snap-start snap-always flex min-h-[calc(100svh-3.5rem)] items-center justify-center px-4 py-8 sm:px-8"
                aria-labelledby="slide-2-title"
            >
                <PosterFrame>
                    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#0c1929] via-[#0f2847] to-[#051018] p-[4.5%] shadow-[0_0_70px_rgba(34,211,238,0.12)]">
                        <div className="pointer-events-none absolute right-[10%] top-[20%] h-px w-[40%] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

                        <div className="relative flex shrink-0 items-center justify-between gap-4">
                            <Image
                                src="/partner-aimlink-dark.png"
                                alt="aim.link"
                                width={200}
                                height={48}
                                className="h-9 w-auto object-contain brightness-110 sm:h-11"
                            />
                            <div className="text-right">
                                <span className="text-[clamp(0.55rem,1vw,0.7rem)] font-medium uppercase tracking-widest text-cyan-300/80">
                                    AI differentiation
                                </span>
                            </div>
                        </div>

                        <div className="relative mt-[4%] grid flex-1 grid-cols-1 gap-[4%] lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                            <div>
                                <h2
                                    id="slide-2-title"
                                    className="text-[clamp(1.5rem,4.2vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-balance"
                                >
                                    Beyond OCR: business intent for the filing last mile
                                </h2>
                                <p className="mt-[3%] text-[clamp(0.85rem,1.5vw,1.2rem)] leading-snug text-cyan-50/85 text-pretty">
                                    Multimodal capture meets <strong className="text-white">tax-specific reasoning</strong>—not
                                    just reading a receipt, but classifying substance against the client profile, flagging what is
                                    missing, and routing work into firm-ready pipelines. That is how teams serve more returns with
                                    the same senior bandwidth.
                                </p>
                                <ul className="mt-[3.5%] space-y-2 text-[clamp(0.7rem,1.15vw,0.95rem)] text-white/75">
                                    <li className="flex gap-2">
                                        <span className="text-cyan-400">→</span>
                                        Intent + context: COA-aligned categories, not flat text extraction.
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-cyan-400">→</span>
                                        Front-office automation: validate at the source before it hits the preparer queue.
                                    </li>
                                </ul>
                            </div>
                            <div className="flex flex-col justify-center rounded-xl border border-white/10 bg-black/25 p-[4%] backdrop-blur-sm">
                                <p className="text-center text-[clamp(0.65rem,1vw,0.8rem)] font-bold uppercase tracking-widest text-cyan-200/70">
                                    Last mile
                                </p>
                                <p className="mt-3 text-center text-[clamp(1.1rem,2.2vw,1.65rem)] font-semibold leading-tight text-white">
                                    Unstructured client chaos → audit-ready, structured engagement
                                </p>
                                <p className="mt-3 text-center text-[clamp(0.65rem,1.05vw,0.8rem)] text-white/55">
                                    Industry pain: a large share of billable time still dies in fragmented intake—AI that understands
                                    intent is the lever.
                                </p>
                            </div>
                        </div>

                        <InvestorQuad className="relative mt-auto" emphasis="ai" />
                    </div>
                </PosterFrame>
            </section>

            {/* Slide 3 — Center: Market scale */}
            <section
                className="snap-start snap-always flex min-h-[calc(100svh-3.5rem)] items-center justify-center px-4 py-8 sm:px-8"
                aria-labelledby="slide-3-title"
            >
                <PosterFrame>
                    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-amber-500/15 bg-gradient-to-br from-[#1c1410] via-[#2a2218] to-[#0d0a08] p-[4.5%] shadow-[0_0_80px_rgba(245,158,11,0.08)]">
                        <div className="relative flex shrink-0 items-center justify-between gap-4">
                            <Image
                                src="/partner-aimlink-dark.png"
                                alt="aim.link"
                                width={200}
                                height={48}
                                className="h-9 w-auto object-contain brightness-110 sm:h-11"
                            />
                            <span className="text-[clamp(0.55rem,1vw,0.7rem)] font-semibold uppercase tracking-widest text-amber-200/80">
                                Market
                            </span>
                        </div>

                        <div className="relative mt-[3%] flex flex-1 flex-col">
                            <h2
                                id="slide-3-title"
                                className="text-[clamp(1.45rem,3.8vw,3rem)] font-bold leading-tight tracking-tight text-balance"
                            >
                                North American compliance is massive—and structurally ready for AI leverage
                            </h2>

                            <div className="mt-[4%] grid flex-1 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                                <StatCard
                                    label="Combined compliance scale (NA)"
                                    value="$160B+"
                                    hint="Non-discretionary professional tax & accounting services envelope (company materials, 2026)."
                                />
                                <StatCard
                                    label="United States"
                                    value="$145.5B"
                                    hint="~157K firms; tens of millions of SMBs in the compliance long tail."
                                />
                                <StatCard
                                    label="Canada (2024)"
                                    value="$30.3B CAD"
                                    hint="30,427 firms; micro-practice majority—SaaS wedge, not bespoke R&D."
                                />
                                <StatCard
                                    label="Micro firms (CA)"
                                    value="74.6%"
                                    hint="Share of Canadian practices with under 5 employees—high fit for packaged AI infrastructure."
                                />
                            </div>

                            <p className="mt-[3%] text-[clamp(0.65rem,1.05vw,0.8rem)] leading-relaxed text-amber-100/55">
                                Figures align with Statistics Canada (NAICS 54121, 2024), IBISWorld / industry summaries, and SBA small
                                business profiles as summarized in Vouchap planning materials—sized for investor discussion, not
                                filing advice.
                            </p>
                        </div>

                        <InvestorQuad className="relative mt-auto" emphasis="market" />
                    </div>
                </PosterFrame>
            </section>

            {/* Slide 4 — Center: aim.link platform leverage */}
            <section
                className="snap-start snap-always flex min-h-[calc(100svh-3.5rem)] items-center justify-center px-4 py-8 sm:px-8"
                aria-labelledby="slide-4-title"
            >
                <PosterFrame>
                    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-violet-400/25 bg-gradient-to-br from-[#12081f] via-[#1e1035] to-[#07040c] p-[4.5%] shadow-[0_0_90px_rgba(167,139,250,0.18)]">
                        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />

                        <div className="relative flex shrink-0 items-center justify-between gap-4">
                            <Image
                                src="/partner-aimlink-dark.png"
                                alt="aim.link"
                                width={220}
                                height={52}
                                className="h-10 w-auto object-contain brightness-125 contrast-100 sm:h-12"
                            />
                            <span className="rounded-md border border-violet-400/30 bg-violet-500/10 px-2 py-1 text-[clamp(0.55rem,1vw,0.7rem)] font-bold uppercase tracking-widest text-violet-200">
                                Platform
                            </span>
                        </div>

                        <div className="relative mt-[4%] flex flex-1 flex-col justify-center">
                            <h2
                                id="slide-4-title"
                                className="text-[clamp(1.5rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-tight text-balance"
                            >
                                Vouchap is aim.link verticalized—reuse the engine, compound the portfolio
                            </h2>
                            <p className="mt-[3%] max-w-[95%] text-[clamp(0.88rem,1.55vw,1.22rem)] leading-snug text-violet-100/88 text-pretty">
                                <strong className="text-white">aim.link</strong> supplies the unified foundation: segregated Spaces,
                                multimodal workflow, and semantic preprocessing. Tax is the first high-value vertical; each
                                additional industry vertical inherits the same core—lowering marginal engineering cost and speeding
                                time-to-ARR versus one-off point tools.
                            </p>

                            <div className="mt-[4%] flex flex-wrap gap-3 text-[clamp(0.7rem,1.15vw,0.95rem)]">
                                <PlatformPill>Physical data isolation architecture</PlatformPill>
                                <PlatformPill>AI-native task &amp; automation fabric</PlatformPill>
                                <PlatformPill>Vertical prompt + policy layers (e.g., CRA / IRS-aware workflows)</PlatformPill>
                            </div>
                        </div>

                        <InvestorQuad className="relative mt-auto" emphasis="platform" />
                    </div>
                </PosterFrame>
            </section>

            <footer className="snap-start flex min-h-[30vh] flex-col items-center justify-center gap-2 px-6 pb-16 pt-8 text-center text-sm text-white/45">
                <p>Scroll snap: each frame is a 16:9 poster canvas (design baseline 1920×1080).</p>
                <Link href="/" className="text-violet-300 underline-offset-4 hover:text-white hover:underline">
                    vouchap.com
                </Link>
            </footer>
        </main>
    );
}

function PosterFrame({ children }: { children: ReactNode }) {
    return (
        <div
            className="flex w-[min(100vw-1.5rem,calc((100svh-5.5rem)*16/9))] shrink-0 items-center justify-center"
            style={{ aspectRatio: "16 / 9" }}
        >
            <div className="h-full w-full">{children}</div>
        </div>
    );
}

function StatCard({ label, value, hint }: { label: string; value: string; hint: string }) {
    return (
        <div className="flex flex-col rounded-xl border border-white/10 bg-black/30 p-3 sm:p-4">
            <p className="text-[clamp(0.55rem,0.95vw,0.72rem)] font-semibold uppercase tracking-wide text-amber-200/70">{label}</p>
            <p className="mt-2 text-[clamp(1.25rem,2.8vw,2rem)] font-bold tabular-nums tracking-tight text-white">{value}</p>
            <p className="mt-auto pt-2 text-[clamp(0.55rem,0.9vw,0.68rem)] leading-snug text-white/50">{hint}</p>
        </div>
    );
}

function PlatformPill({ children }: { children: ReactNode }) {
    return (
        <span className="rounded-lg border border-violet-400/25 bg-violet-950/40 px-3 py-1.5 text-violet-100/90">{children}</span>
    );
}

type QuadEmphasis = "crm" | "ai" | "market" | "platform";

function InvestorQuad({ className, emphasis }: { className?: string; emphasis: QuadEmphasis }) {
    const items: { key: QuadEmphasis; title: string; body: string }[] = [
        {
            key: "crm",
            title: "Firm–client CRM",
            body: "Shared portal, orders, and tasks—tax engagement as a productized workflow.",
        },
        {
            key: "ai",
            title: "AI last mile",
            body: "Intent-aware automation—not just document read, but filing-ready structure.",
        },
        {
            key: "market",
            title: "NA market depth",
            body: "$160B+ envelope; concentrated micro-firms seeking packaged AI.",
        },
        {
            key: "platform",
            title: "aim.link base",
            body: "One engine; verticals amortize R&D and expand TAM per sector.",
        },
    ];

    return (
        <div className={`grid grid-cols-2 gap-2 border-t border-white/10 pt-[2.5%] sm:grid-cols-4 sm:gap-3 ${className ?? ""}`}>
            {items.map(({ key, title, body }) => {
                const active = key === emphasis;
                return (
                    <div
                        key={key}
                        className={`rounded-lg px-2 py-2 sm:px-3 sm:py-2.5 ${
                            active ? "bg-white/10 ring-1 ring-white/20" : "bg-white/[0.04]"
                        }`}
                    >
                        <p
                            className={`text-[clamp(0.55rem,0.95vw,0.72rem)] font-bold uppercase tracking-wide ${
                                active ? "text-white" : "text-white/55"
                            }`}
                        >
                            {title}
                        </p>
                        <p className="mt-1 text-[clamp(0.55rem,0.85vw,0.65rem)] leading-snug text-white/60">{body}</p>
                    </div>
                );
            })}
        </div>
    );
}

