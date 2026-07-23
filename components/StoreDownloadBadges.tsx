import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/storeLinks";

const chipBase =
    "inline-flex shrink-0 items-center rounded-lg border font-medium shadow-sm transition-colors";

const chipByTone = {
    /** Poster / dark surfaces — aligned with showcase & client-join chips */
    onDark:
        `${chipBase} h-9 gap-2 px-3 text-xs border-white/15 bg-white/[0.07] text-white/90 ` +
        "hover:border-white/25 hover:bg-white/12 hover:text-white",
    /** Site navbar — shorter chips so the header row stays airy */
    navbar:
        `${chipBase} h-7 gap-1.5 rounded-md border-gray-200 bg-white/90 px-2 text-[11px] leading-none ` +
        "text-gray-800 backdrop-blur-sm hover:border-gray-300 hover:bg-white " +
        "dark:border-white/15 dark:bg-white/[0.07] dark:text-white/90 " +
        "dark:hover:border-white/25 dark:hover:bg-white/12 dark:hover:text-white",
} as const;

export type StoreDownloadBadgesProps = {
    layout?: "row" | "column";
    tone?: keyof typeof chipByTone;
    className?: string;
};

export function StoreDownloadBadges({
    layout = "row",
    tone = "navbar",
    className,
}: StoreDownloadBadgesProps) {
    const layoutCls =
        layout === "column"
            ? "flex flex-col items-stretch gap-0.5"
            : "flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3";

    const chip = chipByTone[tone];
    const iconClass = tone === "navbar" ? "h-3 w-3 shrink-0" : "h-4 w-4 shrink-0";

    return (
        <div className={[layoutCls, className].filter(Boolean).join(" ")}>
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={chip}>
                <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <span>App Store</span>
            </a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={chip}>
                <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302-8.636-8.634z" />
                </svg>
                <span>Google Play</span>
            </a>
        </div>
    );
}
