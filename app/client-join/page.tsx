"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

// 与 auth/confirm 保持一致的 Web 端基础 URL 处理
const WEB_APP_BASE =
    typeof process !== "undefined" && process.env.NEXT_PUBLIC_WEB_APP_URL
        ? process.env.NEXT_PUBLIC_WEB_APP_URL.replace(/\/$/, "")
        : "https://platform.vouchap.com";
const WEB_APP_CLIENT_JOIN = `${WEB_APP_BASE}/client-join`;
const DEEP_LINK_SCHEME = "vouchap://client-join";

function ClientJoinContent() {
    const [isMobile, setIsMobile] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [deepLinkUrl, setDeepLinkUrl] = useState("");
    const [currentUrl, setCurrentUrl] = useState("");
    const initDone = useRef(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // 解析 URL、构造 token 深链，只执行一次（参考 auth/confirm）
    useEffect(() => {
        if (!mounted || typeof window === "undefined" || initDone.current) return;
        initDone.current = true;

        const search = window.location.search || "";
        const hash = (window.location.hash || "").substring(1);
        const params = new URLSearchParams(search);
        if (hash) {
            new URLSearchParams(hash).forEach((v, k) => params.set(k, v));
        }
        const token = params.get("token") || "";

        setCurrentUrl(window.location.href);

        const deep = token ? `${DEEP_LINK_SCHEME}?token=${encodeURIComponent(token)}` : DEEP_LINK_SCHEME;
        setDeepLinkUrl(deep);

        const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
        setIsMobile(/android|ipad|iphone|ipod/i.test(userAgent));
    }, [mounted]);

    // 移动端：自动尝试打开 App（深链），已安装则直接进入 client-join 流程
    useEffect(() => {
        if (!mounted || !isMobile || typeof window === "undefined" || !deepLinkUrl) return;
        const t = setTimeout(() => {
            window.location.href = deepLinkUrl;
        }, 600);
        return () => clearTimeout(t);
    }, [mounted, isMobile, deepLinkUrl]);

    const getPlatformClientJoinUrl = () => {
        if (typeof window === "undefined") return WEB_APP_CLIENT_JOIN;
        const search = window.location.search || "";
        const hash = window.location.hash || "";
        return `${WEB_APP_CLIENT_JOIN}${search}${hash}`;
    };

    const openInWebApp = () => {
        window.location.href = getPlatformClientJoinUrl();
    };

    const qrCodeUrl = deepLinkUrl
        ? `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(deepLinkUrl)}`
        : "";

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

    return (
        <div className="min-h-screen flex items-center justify-center py-3 px-4 bg-gray-50 dark:bg-black relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 w-full max-w-sm bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20 dark:border-gray-800 rounded-2xl shadow-2xl p-5 text-center animate-fade-in-up">
                {/* Logo + 品牌 */}
                <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-600 p-0.5 shadow flex-shrink-0">
                        <div className="w-full h-full bg-white dark:bg-gray-900 rounded-[10px] flex items-center justify-center overflow-hidden">
                            <Image src="/logo.png" alt="Vouchap" width={40} height={40} className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <span className="text-lg font-bold font-poppins tracking-tight text-gray-900 dark:text-white">Vouchap</span>
                </div>
                <h1 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-2">
                    连接你的记账空间给事务所
                </h1>

                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                    你即将通过此链接，将自己的一个 Vouchap 空间作为 Client 授权给邀请你的事务所。
                </p>

                {/* 步骤说明 */}
                <div className="text-left text-xs text-gray-600 dark:text-gray-400 bg-gray-50/80 dark:bg-gray-800/60 rounded-xl p-3 mb-4 space-y-1.5">
                    <p className="font-medium text-gray-700 dark:text-gray-200">处理步骤：</p>
                    <ol className="list-decimal list-inside space-y-1">
                        <li>在 App 或浏览器中登录 / 注册 Vouchap 账号。</li>
                        <li>选择一个已有空间，或新建一个空间，作为本事务所的 Client。</li>
                        <li>确认后，系统会建立 firm–client 关系并为该 Client 创建一条服务订单。</li>
                    </ol>
                </div>

                {/* 中间区域：移动端 = Open App 按钮，PC 端 = 二维码 */}
                {isMobile ? (
                    <>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                            推荐在 Vouchap App 中完成上述步骤。
                        </p>
                        <a
                            href={deepLinkUrl || DEEP_LINK_SCHEME}
                            className="inline-flex items-center justify-center w-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white px-8 py-3 rounded-xl font-medium shadow-lg hover:opacity-95 active:scale-[0.98] transition-all mb-4"
                        >
                            在 App 中继续
                        </a>
                    </>
                ) : (
                    <>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                            用手机扫描二维码，在 Vouchap App 中继续。
                        </p>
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

                {/* 下载 App */}
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">还没有安装 App？</p>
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

                {/* 分隔线 */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                    <span className="text-xs text-gray-400">或</span>
                    <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                </div>

                {/* 浏览器继续 */}
                <button
                    onClick={openInWebApp}
                    className="w-full flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-xl transition-all active:scale-[0.98] font-medium text-sm border border-gray-200 dark:border-gray-600"
                >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>在浏览器中继续上述 3 步</span>
                </button>

                {currentUrl && (
                    <p className="mt-3 text-[10px] text-gray-400 break-all">
                        链接：{currentUrl}
                    </p>
                )}
            </div>
        </div>
    );
}

export default function ClientJoinPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
                    <div className="w-12 h-12 border-4 border-[#6C5CE7] border-t-transparent rounded-full animate-spin" />
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
                </div>
            }
        >
            <ClientJoinContent />
        </Suspense>
    );
}

