/**
 * Static landing images under public/vouchap_landing_assets/.
 * Bump ASSET_V when replacing files so browsers and CDNs fetch the new asset.
 */
export const ASSET_V = "20260502";

/** Secure Portal client invite landing page (Hero + Firm invite flow primary art). */
export const webSecurePortalInvite = {
    src: `/vouchap_landing_assets/web_secure_portal_invite.png?v=${ASSET_V}`,
    width: 550,
    height: 1024,
} as const;

/** Cody assistant panel (Firm invite flow secondary card). */
export const webCodyAssistant = {
    src: `/vouchap_landing_assets/web_cody_assistant.png?v=${ASSET_V}`,
    width: 504,
    height: 1024,
} as const;
