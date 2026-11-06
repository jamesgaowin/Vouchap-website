/** Same fallbacks as `app/client-join/page.tsx` — override via NEXT_PUBLIC_* */
export const APP_STORE_URL =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_APP_STORE_URL) ||
    "https://apps.apple.com/us/app/receiptap/id6758536342";

export const PLAY_STORE_URL =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PLAY_STORE_URL) ||
    "https://play.google.com/store/apps/details?id=com.vouchap.app";
