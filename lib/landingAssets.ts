/**
 * Static landing images under public/vouchap_landing_assets/.
 * Bump ASSET_V when replacing files so browsers and CDNs fetch the new asset.
 */
export const ASSET_V = "20260501";

/** Firm web: Clients list + Cody assistant (Hero primary product shot). */
export const webFirmClientsHero = {
    src: `/vouchap_landing_assets/web_firm_clients.png?v=${ASSET_V}`,
    width: 1024,
    height: 632,
} as const;

/** Narrow Cody assistant chat panel (Firm invite section secondary card). */
export const webCodyAssistant = {
    src: `/vouchap_landing_assets/web_cody_assistant.png?v=${ASSET_V}`,
    width: 504,
    height: 1024,
} as const;
