"use client";

import { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";

const PLATFORM_BASE =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_WEB_APP_URL
    ? process.env.NEXT_PUBLIC_WEB_APP_URL
    : "https://platform.vouchap.com"
  ).replace(/\/$/, "");

// Web 端：Client 邀请流程的实际入口路径，可通过环境变量覆盖
const WEB_CLIENT_SETUP_PATH =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_WEB_CLIENT_SETUP_PATH) ||
  "/auth/setup";

// App 端：深链完整 scheme（如 vouchap://invite）。若环境变量只填 vouchap，则自动补全为 vouchap://invite
const _rawScheme =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_CLIENT_DEEP_LINK_SCHEME) || "";
const APP_DEEP_LINK_SCHEME =
  _rawScheme && _rawScheme.includes("://") ? _rawScheme : "vouchap://invite";

// App Store / Google Play 实际上线地址，推荐在 Vercel / 环境变量中配置
const APP_STORE_URL =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_APP_STORE_URL) ||
  "https://apps.apple.com/app/vouchap";

const PLAY_STORE_URL =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PLAY_STORE_URL) ||
  "https://play.google.com/store/apps"; // 请在环境变量中配置为具体应用地址

function ClientJoinContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const firmNameParam =
    searchParams.get("firmName") ||
    searchParams.get("firm_name") ||
    searchParams.get("firm") ||
    "";
  const firmLogo = searchParams.get("logo") || "/logo.png";

  const firmName = firmNameParam.trim() || "Your tax firm";

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof navigator === "undefined") return;
    const ua = navigator.userAgent || (navigator as any).vendor || (window as any).opera;
    setIsMobile(/android|iphone|ipad|ipod/i.test(ua));
  }, []);

  const handleAction = (type: "app" | "web") => {
    const safeToken = token.trim();

    if (type === "app") {
      const deepLink =
        safeToken.length > 0
          ? `${APP_DEEP_LINK_SCHEME}?token=${encodeURIComponent(safeToken)}`
          : APP_DEEP_LINK_SCHEME;
      window.location.href = deepLink;

      // Fallback：若未安装 App，大约 2 秒后跳转到应用商店
      setTimeout(() => {
        const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent || "");
        window.location.href = isIOS ? APP_STORE_URL : PLAY_STORE_URL;
      }, 2000);
    } else {
      const base = PLATFORM_BASE.replace(/\/$/, "");
      const query = safeToken.length > 0 ? `?token=${encodeURIComponent(safeToken)}` : "";
      const url = `${base}${WEB_CLIENT_SETUP_PATH}${query}`;
      window.location.href = url;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Card */}
      <div className="bg-white max-w-md w-full rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        {/* Firm branding + headline */}
        <div className="p-8 text-center bg-gradient-to-b from-slate-50 to-white">
          <div className="w-20 h-20 rounded-2xl mx-auto mb-4 shadow-sm overflow-hidden bg-slate-100 flex items-center justify-center">
            <Image
              src={firmLogo}
              alt={firmName}
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl font-bold text-slate-900 leading-tight">
            {firmName}{" "}
            <span className="block text-base font-semibold text-slate-700 mt-1">
              invites you to join your Secure Tax Portal
            </span>
          </h1>
          <p className="mt-3 text-sm text-slate-500 leading-relaxed">
            Your all-in-one space to safely organize receipts, track tax filings, and stay connected
            with your tax professional.
          </p>
        </div>

        {/* Value props + actions */}
        <div className="px-8 pb-8 pt-4 space-y-6">
          {/* Client-centric benefits */}
          <div className="space-y-4">
            <FeatureItem
              icon="🔒"
              kicker="Secure storage"
              title="Bank-level security"
              desc="Your sensitive financial documents are encrypted and stored in a private vault, so your privacy is always protected."
            />
            <FeatureItem
              icon="📸"
              kicker="One-tap upload"
              title="Snap & sync"
              desc="No more paper piles. Capture receipts on the go and sync them instantly with our team from your phone."
            />
            <FeatureItem
              icon="👥"
              kicker="Transparent progress"
              title="Real-time collaboration"
              desc="Stay updated on your filing status and exchange notes with us directly—no more repeated calls to check in."
            />
            <FeatureItem
              icon="📁"
              kicker="Permanent record"
              title="Lifetime tax history"
              desc="Access your historical returns and receipts anytime, anywhere for future reference and reuse."
            />
          </div>

          <hr className="border-slate-100" />

          {/* Actions */}
          <div className="flex flex-col gap-3">
            {isMobile ? (
              <>
                <button
                  onClick={() => handleAction("app")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-100 text-sm"
                >
                  Set up my secure space
                </button>
                <button
                  onClick={() => handleAction("web")}
                  className="w-full bg-slate-900 hover:bg-slate-950 text-white font-semibold py-3 rounded-xl transition-all shadow-md text-sm"
                >
                  Continue in browser
                </button>
                <p className="text-xs text-center text-slate-400">
                  Use the app for the fastest document upload experience.
                </p>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleAction("web")}
                  className="w-full bg-slate-900 hover:bg-slate-950 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-slate-200 text-sm"
                >
                  Continue to my web portal
                </button>
                <button
                  onClick={() => handleAction("app")}
                  className="w-full border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold py-3 rounded-xl transition-all text-sm"
                >
                  Prefer mobile? Open in app
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Trust footer */}
      <footer className="mt-6 text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-slate-500 text-xs">
          <span>🔒 SSL Encrypted &amp; SOC2 Compliant Storage</span>
        </div>
        <p className="text-[11px] text-slate-400 max-w-xs leading-relaxed mx-auto">
          This secure link was generated by {firmName} for official tax collaboration with you, powered
          by Vouchap.
        </p>
      </footer>
    </div>
  );
}

export default function ClientJoinPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="mt-4 text-sm text-slate-500">Loading...</p>
        </div>
      }
    >
      <ClientJoinContent />
    </Suspense>
  );
}

type FeatureItemProps = {
  icon: string;
  kicker: string;
  title: string;
  desc: string;
};

function FeatureItem({ icon, kicker, title, desc }: FeatureItemProps) {
  return (
    <div className="flex gap-4 items-start">
      <div className="text-2xl bg-slate-50 w-12 h-12 flex items-center justify-center rounded-lg">
        <span>{icon}</span>
      </div>
      <div className="flex-1 text-left">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-500">
          {kicker}
        </p>
        <h3 className="text-sm font-bold text-slate-800 mt-0.5">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
