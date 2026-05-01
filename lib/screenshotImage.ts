/**
 * Product screenshots under `public/vouchap_landing_assets/`.
 *
 * `unoptimized: true` skips Next.js image optimization (Sharp → WebP/AVIF resize). That avoids
 * softening on fine UI text. For crisp Retina output, source PNGs should be ~2× the max CSS width
 * they are displayed at (e.g. 1600–2400px wide for full-column cards).
 */
export const screenshotImage = {
    unoptimized: true as const,
};
