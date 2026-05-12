/** Same fallbacks as `app/client-join/page.tsx` — override via NEXT_PUBLIC_* */
export const APP_STORE_URL =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_APP_STORE_URL) ||
    "https://apps.apple.com/app/vouchap";

export const PLAY_STORE_URL =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PLAY_STORE_URL) ||
    "https://play.google.com/store/apps";
