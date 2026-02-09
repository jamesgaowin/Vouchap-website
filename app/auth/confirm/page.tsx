"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Copy, Check, ExternalLink } from "lucide-react";

// Web 应用 auth 确认页地址（改密码、确认邮件等均在网页端完成）
// 生产环境：https://platform.vouchap.com；可通过 NEXT_PUBLIC_WEB_APP_URL 覆盖
const WEB_APP_AUTH_CONFIRM =
    typeof process !== "undefined" && process.env.NEXT_PUBLIC_WEB_APP_URL
        ? `${process.env.NEXT_PUBLIC_WEB_APP_URL.replace(/\/$/, "")}/auth/confirm`
        : "https://platform.vouchap.com/auth/confirm";

function ConfirmContent() {
    const searchParams = useSearchParams();
    const [params, setParams] = useState<Record<string, string>>({});
    const [isMobile, setIsMobile] = useState(false);
    const [copied, setCopied] = useState(false);
    const [currentUrl, setCurrentUrl] = useState("");
    const [redirectFailed, setRedirectFailed] = useState(false);

    useEffect(() => {
        // 1. Gather Params (Search + Hash)
        const newParams: Record<string, string> = {};

        // Search Params
        searchParams.forEach((value, key) => {
            newParams[key] = value;
        });

        // Hash Params (e.g., #access_token=...)
        if (typeof window !== "undefined") {
            const hash = window.location.hash.substring(1); // remove '#'
            if (hash) {
                const hashPairs = hash.split("&");
                hashPairs.forEach((pair) => {
                    const [key, value] = pair.split("=");
                    if (key && value) {
                        newParams[key] = decodeURIComponent(value);
                    }
                });
            }
            setCurrentUrl(window.location.href);
        }

        setParams(newParams);

        // 2. Detect Mobile
        const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
        const mobileRegex = /android|ipad|iphone|ipod/i;
        const isMobileDevice = mobileRegex.test(userAgent);
        setIsMobile(isMobileDevice);

        // 3. Mobile Redirect Logic
        if (isMobileDevice) {
            // Build Deep Link
            // vouchap://auth/confirm?token_hash=...
            const deepLinkBase = "vouchap://auth/confirm";

            // Construct query string for deep link from gathered params
            const qs = Object.entries(newParams)
                .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
                .join("&");

            const deepLink = `${deepLinkBase}?${qs}`;

            // Attempt redirect
            const start = Date.now();
            window.location.href = deepLink;

            // Fallback if not opened within 3s
            const timer = setTimeout(() => {
                if (Date.now() - start < 4000) {
                    // If the time passed is roughly expected, imply we are still on the page
                    setRedirectFailed(true);
                }
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [searchParams]);

    // Build platform URL with current page's query + hash (token may be in either)
    const getPlatformConfirmUrl = () => {
        if (typeof window === "undefined") return WEB_APP_AUTH_CONFIRM;
        const search = window.location.search || "";
        const hash = window.location.hash || "";
        return `${WEB_APP_AUTH_CONFIRM}${search}${hash}`;
    };

    const copyToClipboard = () => {
        const urlToCopy = getPlatformConfirmUrl();
        navigator.clipboard.writeText(urlToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const openInWebApp = () => {
        window.location.href = getPlatformConfirmUrl();
    };

    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(currentUrl)}`;

    // Mobile View
    if (isMobile) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
                <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex items-center justify-center mx-auto">
                        <Image src="/logo.png" alt="Vouchap" width={50} height={50} className="w-12 h-12 object-contain" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Opening Vouchap...</h2>
                    <p className="text-gray-500 dark:text-gray-400">If the app doesn't open automatically, click below.</p>

                    <button
                        onClick={() => {
                            const qs = Object.entries(params)
                                .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
                                .join("&");
                            window.location.href = `vouchap://auth/confirm?${qs}`;
                        }}
                        className="bg-[#7C3AED] text-white px-8 py-3 rounded-full font-medium hover:bg-[#6D28D9] transition-all shadow-lg shadow-purple-500/30"
                    >
                        Open App
                    </button>

                    {redirectFailed && (
                        <div className="pt-8 space-y-4 animate-fade-in">
                            <p className="text-sm text-gray-500">Don&apos;t have the app yet?</p>
                            <div className="flex flex-col gap-3">
                                <a href="#" className="bg-black text-white px-6 py-2.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-80 transition-opacity">
                                    {/* Apple Icon */}
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.02 3.65-1.02.52 0 2 .09 3.1 1.09-1.55 1.15-1.89 3.55-.4 5.92-.76 1.89-1.85 3.8-3.43 6.24zm-2.81-16c.48-1.58 3.51-2.9 3.01.27-.67 2.65-4.27 2.51-3.01-.27z" /></svg>
                                    <span className="font-medium">App Store</span>
                                </a>
                                <a href="#" className="bg-black text-white px-6 py-2.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-80 transition-opacity">
                                    {/* Google Play Icon */}
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,13.1L21.7,12.3C22.1,12.1 22.1,11.9 21.7,11.7L20.3,10.9L17.65,13.55L20.3,13.1M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z" /></svg>
                                    <span className="font-medium">Google Play</span>
                                </a>
                            </div>
                            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Or complete in this browser</p>
                                <button
                                    type="button"
                                    onClick={() => { window.location.href = getPlatformConfirmUrl(); }}
                                    className="w-full flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-xl transition-all font-medium text-sm"
                                >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    {params.type === "recovery" ? "Set password in browser" : "Continue in browser"}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Desktop View
    return (
        <div className="min-h-screen flex items-center justify-center py-3 px-4 bg-gray-50 dark:bg-black relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 w-full max-w-sm bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20 dark:border-gray-800 rounded-2xl shadow-2xl p-5 text-center animate-fade-in-up">

                {/* Logo + title: compact, mobile-first */}
                <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-600 p-0.5 shadow flex-shrink-0">
                        <div className="w-full h-full bg-white dark:bg-gray-900 rounded-[10px] flex items-center justify-center overflow-hidden">
                            <Image src="/logo.png" alt="Vouchap" width={40} height={40} className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <span className="text-lg font-bold font-poppins tracking-tight text-gray-900 dark:text-white">Vouchap</span>
                </div>
                <h1 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-3">
                    {params.type === 'recovery' ? 'Reset Password' :
                        params.type === 'signup' ? 'Confirm Email' :
                            params.type === 'invite' ? 'Accept Invitation' :
                                params.type === 'email_change' ? 'Confirm Email Change' :
                                    'Complete Verification'}
                </h1>

                {/* Primary: Scan to open in App */}
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Scan to open in App</p>
                <div className="flex justify-center mb-3">
                    <div className="relative bg-white dark:bg-gray-800 p-2 rounded-xl border border-gray-100 dark:border-gray-700">
                        {currentUrl ? (
                            <img src={qrCodeUrl} alt="Scan to open" width={140} height={140} className="rounded-lg" />
                        ) : (
                            <div className="w-[140px] h-[140px] bg-gray-100 dark:bg-gray-700 animate-pulse rounded-lg" />
                        )}
                    </div>
                </div>

                {/* Download App */}
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Don&apos;t have the app? Download</p>
                <div className="flex justify-center gap-2 mb-4">
                    <a href="#" className="opacity-90 hover:opacity-100 transition-all">
                        <div className="h-8 bg-black dark:bg-white text-white dark:text-black px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.02 3.65-1.02.52 0 2 .09 3.1 1.09-1.55 1.15-1.89 3.55-.4 5.92-.76 1.89-1.85 3.8-3.43 6.24zm-2.81-16c.48-1.58 3.51-2.9 3.01.27-.67 2.65-4.27 2.51-3.01-.27z" /></svg>
                            App Store
                        </div>
                    </a>
                    <a href="#" className="opacity-90 hover:opacity-100 transition-all">
                        <div className="h-8 bg-black dark:bg-white text-white dark:text-black px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,13.1L21.7,12.3C22.1,12.1 22.1,11.9 21.7,11.7L20.3,10.9L17.65,13.55L20.3,13.1M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z" /></svg>
                            Google Play
                        </div>
                    </a>
                </div>

                {/* Divider: or */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                    <span className="text-xs text-gray-400">or</span>
                    <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                </div>

                {/* Go to Platform / Set password in browser */}
                <button
                    onClick={openInWebApp}
                    className="w-full flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-xl transition-all active:scale-[0.98] font-medium text-sm border border-gray-200 dark:border-gray-600"
                >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{params.type === "recovery" ? "Set password in browser" : "Go to Platform"}</span>
                </button>
                <button
                    onClick={copyToClipboard}
                    className="w-full flex items-center justify-center gap-2 mt-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 py-2 text-xs transition-colors"
                >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Link Copied" : "Copy Link"}</span>
                </button>
            </div>
        </div>
    );
}

export default function ConfirmPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <ConfirmContent />
        </Suspense>
    );
}
