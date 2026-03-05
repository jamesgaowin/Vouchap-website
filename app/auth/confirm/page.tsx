"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

// Web 端应用已部署在 Cloudflare，请确保 .env 中 NEXT_PUBLIC_WEB_APP_URL 指向实际域名（如 https://platform.vouchap.com）
const WEB_APP_BASE =
    typeof process !== "undefined" && process.env.NEXT_PUBLIC_WEB_APP_URL
        ? process.env.NEXT_PUBLIC_WEB_APP_URL.replace(/\/$/, "")
        : "https://platform.vouchap.com";
const WEB_APP_AUTH_CONFIRM = `${WEB_APP_BASE}/auth/confirm`;
const DEEP_LINK_SCHEME = "vouchap://auth/confirm";

// App Store / Google Play：与 client-join 保持一致，供下载按钮和二维码复用
const APP_STORE_URL =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_APP_STORE_URL) ||
    "https://apps.apple.com/app/vouchap";

const PLAY_STORE_URL =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PLAY_STORE_URL) ||
    "https://play.google.com/store/apps";

function ConfirmContent() {
    const [params, setParams] = useState<Record<string, string>>({});
    const [isMobile, setIsMobile] = useState(false);
    const [currentUrl, setCurrentUrl] = useState("");
    const [deepLinkUrl, setDeepLinkUrl] = useState("");
    const [mounted, setMounted] = useState(false);
    const [storeQrModal, setStoreQrModal] = useState<"appstore" | "playstore" | null>(null);
    const initDone = useRef(false);
    const fallbackRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    // 仅执行一次：解析 URL 并设置 state，用 ref 防止重复执行导致 React #310 无限重渲染
    useEffect(() => {
        if (!mounted || typeof window === "undefined" || initDone.current) return;
        initDone.current = true;
        const search = window.location.search || "";
        const hash = (window.location.hash || "").substring(1);
        const newParams: Record<string, string> = {};
        if (search) new URLSearchParams(search).forEach((value, key) => { newParams[key] = value; });
        if (hash) hash.split("&").forEach((pair) => {
            const eq = pair.indexOf("=");
            if (eq > 0) newParams[pair.slice(0, eq)] = decodeURIComponent(pair.slice(eq + 1));
        });
        setCurrentUrl(window.location.href);
        setParams(newParams);

        const sp = new URLSearchParams(search);
        if (hash) new URLSearchParams(hash).forEach((v, k) => sp.set(k, v));
        setDeepLinkUrl(sp.toString() ? `${DEEP_LINK_SCHEME}?${sp.toString()}` : DEEP_LINK_SCHEME);

        const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
        setIsMobile(/android|ipad|iphone|ipod/i.test(userAgent));
    }, [mounted]);

    // 密码重置（recovery）：仅 PC 端自动跳转 Web App 确认页（2 秒）；移动端优先走「打开 App」逻辑
    useEffect(() => {
        if (!mounted || isMobile || typeof window === "undefined") return;
        const hash = window.location.hash;
        const search = window.location.search;
        const typeMatch = hash ? hash.match(/[?&]type=([^&]+)/) : null;
        const type = typeMatch ? decodeURIComponent(typeMatch[1]) : new URLSearchParams(search).get("type");
        if (type === "recovery" && (hash.includes("access_token") || search.includes("token_hash"))) {
            const redirect = `${WEB_APP_AUTH_CONFIRM}${search}${hash}`;
            const t = setTimeout(() => {
                window.location.href = redirect;
            }, 2000);
            return () => clearTimeout(t);
        }
    }, [mounted, isMobile]);

    // 移动端：2 秒后优先尝试打开 App（深链），未安装时约 2 秒后回退到 Web
    useEffect(() => {
        if (!mounted || !isMobile || typeof window === "undefined") return;
        const t1 = setTimeout(() => {
            const search = window.location.search || "";
            const hash = (window.location.hash || "").substring(1);
            const sp = new URLSearchParams(search);
            if (hash) new URLSearchParams(hash).forEach((v, k) => sp.set(k, v));
            const link = sp.toString() ? `${DEEP_LINK_SCHEME}?${sp.toString()}` : DEEP_LINK_SCHEME;
            window.location.href = link;
            fallbackRef.current = setTimeout(() => {
                window.location.href = `${WEB_APP_AUTH_CONFIRM}${search}${hash ? "#" + hash : ""}`;
            }, 2000);
        }, 2000);
        return () => {
            clearTimeout(t1);
            if (fallbackRef.current) clearTimeout(fallbackRef.current);
        };
    }, [mounted, isMobile]);

    // Continue in browser：跳转到 Cloudflare 部署的 Web 端应用确认页（NEXT_PUBLIC_WEB_APP_URL）
    const getPlatformConfirmUrl = () => {
        if (typeof window === "undefined") return WEB_APP_AUTH_CONFIRM;
        const search = window.location.search || "";
        const hash = window.location.hash || "";
        return `${WEB_APP_AUTH_CONFIRM}${search}${hash}`;
    };

    const openInWebApp = () => {
        window.location.href = getPlatformConfirmUrl();
    };

    // 二维码：编码 vouchap:// 深链，扫码在手机端打开 Vouchap 应用
    const qrCodeUrl = deepLinkUrl
        ? `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(deepLinkUrl)}`
        : "";

    // Web 端：应用市场链接的二维码，点击下载按钮时浮层展示，扫码设备直达商店
    const appStoreQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(APP_STORE_URL)}`;
    const playStoreQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(PLAY_STORE_URL)}`;

    // 未挂载（SSR 或首屏）：显示加载态，避免黑屏或报错
    if (!mounted) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
                <div className="text-center space-y-4">
                    <div className="w-12 h-12 border-4 border-[#6C5CE7] border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-gray-600 dark:text-gray-400">Loading...</p>
                </div>
            </div>
        );
    }

    const pageTitle = params.type === "recovery" ? "Reset Password" :
        params.type === "signup" ? "Confirm Email" :
        params.type === "invite" ? "Accept Invitation" :
        params.type === "email_change" ? "Confirm Email Change" :
        "Complete Verification";

    // 同一页面：PC 与移动端共用卡片布局；PC 显示二维码，移动端显示 Open App 并自动跳转
    return (
        <div className="min-h-screen flex items-center justify-center py-3 px-4 bg-gray-50 dark:bg-black relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 w-full max-w-sm bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20 dark:border-gray-800 rounded-2xl shadow-2xl p-5 text-center animate-fade-in-up">

                {/* Logo + 品牌 + 标题：统一 */}
                <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-600 p-0.5 shadow flex-shrink-0">
                        <div className="w-full h-full bg-white dark:bg-gray-900 rounded-[10px] flex items-center justify-center overflow-hidden">
                            <Image src="/logo.png" alt="Vouchap" width={40} height={40} className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <span className="text-lg font-bold font-poppins tracking-tight text-gray-900 dark:text-white">Vouchap</span>
                </div>
                <h1 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-3">{pageTitle}</h1>

                {/* 中间区域：移动端 = Open App 按钮，PC 端 = 二维码 */}
                {isMobile ? (
                    <>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Tap below to open in the Vouchap app.</p>
                        <a
                            href={deepLinkUrl || DEEP_LINK_SCHEME}
                            className="inline-flex items-center justify-center w-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white px-8 py-3 rounded-xl font-medium shadow-lg hover:opacity-95 active:scale-[0.98] transition-all mb-4"
                        >
                            Open App
                        </a>
                    </>
                ) : (
                    <>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Scan to open in App</p>
                        <div className="flex justify-center mb-4">
                            <div className="relative bg-white dark:bg-gray-800 p-2 rounded-xl border border-gray-100 dark:border-gray-700">
                                {deepLinkUrl ? (
                                    <img src={qrCodeUrl} alt="Scan to open" width={140} height={140} className="rounded-lg" />
                                ) : (
                                    <div className="w-[140px] h-[140px] bg-gray-100 dark:bg-gray-700 animate-pulse rounded-lg" />
                                )}
                            </div>
                        </div>
                    </>
                )}

                {/* 下载 App：统一；移动端直接跳商店，Web 端点击弹出商店链接二维码 */}
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Don&apos;t have the app? Download</p>
                <div className="flex justify-center gap-2 mb-4">
                    {isMobile ? (
                        <>
                            <a
                                href={APP_STORE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="opacity-90 hover:opacity-100 transition-all"
                            >
                                <div className="h-8 bg-black dark:bg-white text-white dark:text-black px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.02 3.65-1.02.52 0 2 .09 3.1 1.09-1.55 1.15-1.89 3.55-.4 5.92-.76 1.89-1.85 3.8-3.43 6.24zm-2.81-16c.48-1.58 3.51-2.9 3.01.27-.67 2.65-4.27 2.51-3.01-.27z" /></svg>
                                    App Store
                                </div>
                            </a>
                            <a
                                href={PLAY_STORE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="opacity-90 hover:opacity-100 transition-all"
                            >
                                <div className="h-8 bg-black dark:bg-white text-white dark:text-black px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,13.1L21.7,12.3C22.1,12.1 22.1,11.9 21.7,11.7L20.3,10.9L17.65,13.55L20.3,13.1M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z" /></svg>
                                    Google Play
                                </div>
                            </a>
                        </>
                    ) : (
                        <>
                            <button
                                type="button"
                                onClick={() => setStoreQrModal("appstore")}
                                className="opacity-90 hover:opacity-100 transition-all"
                            >
                                <div className="h-8 bg-black dark:bg-white text-white dark:text-black px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.02 3.65-1.02.52 0 2 .09 3.1 1.09-1.55 1.15-1.89 3.55-.4 5.92-.76 1.89-1.85 3.8-3.43 6.24zm-2.81-16c.48-1.58 3.51-2.9 3.01.27-.67 2.65-4.27 2.51-3.01-.27z" /></svg>
                                    App Store
                                </div>
                            </button>
                            <button
                                type="button"
                                onClick={() => setStoreQrModal("playstore")}
                                className="opacity-90 hover:opacity-100 transition-all"
                            >
                                <div className="h-8 bg-black dark:bg-white text-white dark:text-black px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,13.1L21.7,12.3C22.1,12.1 22.1,11.9 21.7,11.7L20.3,10.9L17.65,13.55L20.3,13.1M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z" /></svg>
                                    Google Play
                                </div>
                            </button>
                        </>
                    )}
                </div>

                {/* 分隔线 or：统一 */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                    <span className="text-xs text-gray-400">or</span>
                    <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                </div>

                {/* Continue in browser：跳转到 Cloudflare 部署的 Web 端应用 */}
                <button
                    onClick={openInWebApp}
                    className="w-full flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-xl transition-all active:scale-[0.98] font-medium text-sm border border-gray-200 dark:border-gray-600"
                >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Continue in browser</span>
                </button>
            </div>

            {/* Web 端：点击下载按钮时浮出应用市场链接二维码，扫码设备直达商店 */}
            {storeQrModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
                    onClick={() => setStoreQrModal(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Store link QR code"
                >
                    <div
                        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 flex flex-col items-center max-w-xs w-full border border-gray-100 dark:border-gray-800"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-2">
                            {storeQrModal === "appstore"
                                ? "Scan to open App Store"
                                : "Scan to open Google Play"}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 text-center">
                            Use your phone camera to scan and go to the store.
                        </p>
                        <div className="bg-white dark:bg-gray-900 p-2 rounded-xl border border-gray-200 dark:border-gray-700 mb-4">
                            <img
                                src={storeQrModal === "appstore" ? appStoreQrUrl : playStoreQrUrl}
                                alt={storeQrModal === "appstore" ? "App Store link" : "Google Play link"}
                                width={200}
                                height={200}
                                className="rounded-lg"
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => setStoreQrModal(null)}
                            className="w-full py-2.5 rounded-xl text-sm font-medium bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function ConfirmPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
                    <div className="w-12 h-12 border-4 border-[#6C5CE7] border-t-transparent rounded-full animate-spin" />
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
                </div>
            }
        >
            <ConfirmContent />
        </Suspense>
    );
}
