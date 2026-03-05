"use client";

import { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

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

// Supabase：用于在落地页实时校验邀请是否仍然有效（is_active、未过期、未达人数上限）
const SUPABASE_URL =
  typeof process !== "undefined" ? process.env.NEXT_PUBLIC_SUPABASE_URL : undefined;
const SUPABASE_ANON_KEY =
  typeof process !== "undefined" ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY : undefined;

// App Store / Google Play：构建时从 NEXT_PUBLIC_* 内联。本地测试请在 .env.local 中配置并重启 dev server (npm run dev)
const APP_STORE_URL =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_APP_STORE_URL) ||
  "https://apps.apple.com/app/vouchap";

const PLAY_STORE_URL =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PLAY_STORE_URL) ||
  "https://play.google.com/store/apps";

type InviteStatus = "unknown" | "valid" | "invalid";

function ClientJoinContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const firmNameParam =
    searchParams.get("firmName") ||
    searchParams.get("firm_name") ||
    searchParams.get("firm") ||
    "";
  const firmLogo = searchParams.get("logo") || "/logo.png";

  // 邀请链接一定来自 firm，无参数时用通用称呼确保标题始终打出 firm 名称
  const firmName = firmNameParam.trim() || "Your tax firm";

  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [inviteStatus, setInviteStatus] = useState<InviteStatus>("unknown");
  const [storeQrModal, setStoreQrModal] = useState<"appstore" | "playstore" | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof navigator === "undefined") return;
    const ua = navigator.userAgent || (navigator as any).vendor || (window as any).opera;
    setIsMobile(/android|iphone|ipad|ipod/i.test(ua));
  }, []);

  // 校验邀请是否仍然有效：通过 Supabase RPC firm_get_client_invite_info，
  // 与 App 端 auth/setup 使用的逻辑保持一致
  useEffect(() => {
    const trimmed = token.trim();

    // 无 token 视为失效邀请
    if (!trimmed) {
      setInviteStatus("invalid");
      return;
    }

    // 若未配置 Supabase 环境变量，则不做远程校验，回退为「始终视为有效」
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      setInviteStatus("valid");
      return;
    }

    let cancelled = false;
    const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    (async () => {
      try {
        const { data, error } = await client.rpc("firm_get_client_invite_info", {
          p_token: trimmed,
        });

        if (cancelled) return;

        const rows = Array.isArray(data) ? data : data ? [data] : [];
        if (error || rows.length === 0) {
          setInviteStatus("invalid");
        } else {
          setInviteStatus("valid");
        }
      } catch {
        if (!cancelled) {
          setInviteStatus("invalid");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const deepLinkUrl =
    token.trim().length > 0
      ? `${APP_DEEP_LINK_SCHEME}?token=${encodeURIComponent(token.trim())}`
      : APP_DEEP_LINK_SCHEME;

  // 移动端：稍停留后自动尝试打开 App（已安装则跳转进 App），与 auth/confirm 一致
  useEffect(() => {
    if (!mounted || !isMobile || typeof window === "undefined") return;
    const t = setTimeout(() => {
      window.location.href = deepLinkUrl;
    }, 2000);
    return () => clearTimeout(t);
  }, [mounted, isMobile, deepLinkUrl]);

  const openInWebApp = () => {
    const base = PLATFORM_BASE.replace(/\/$/, "");
    const query = token.trim().length > 0 ? `?token=${encodeURIComponent(token.trim())}` : "";
    window.location.href = `${base}${WEB_CLIENT_SETUP_PATH}${query}`;
  };

  // 二维码：编码深链，扫码在手机端打开 App（与 auth/confirm 一致）
  const qrCodeUrl = deepLinkUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(deepLinkUrl)}`
    : "";

  // Web 端：应用市场链接的二维码，点击下载按钮时浮层展示，扫码设备直达商店
  const appStoreQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(APP_STORE_URL)}`;
  const playStoreQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(PLAY_STORE_URL)}`;

  const storeButtonClass = "inline-flex h-8 w-[7.25rem] bg-black text-white px-3 rounded-lg items-center justify-center gap-1.5 text-xs font-medium";
  // Web 端（!isMobile）：点击弹出商店链接二维码浮层；移动端：直接跳转商店
  const appStoreButton = isMobile ? (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="opacity-90 hover:opacity-100 transition-all block"
    >
      <span className={storeButtonClass}>
        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        App Store
      </span>
    </a>
  ) : (
    <button
      type="button"
      onClick={() => setStoreQrModal("appstore")}
      className="opacity-90 hover:opacity-100 transition-all block text-left"
    >
      <span className={storeButtonClass}>
        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        App Store
      </span>
    </button>
  );
  const playStoreButton = isMobile ? (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="opacity-90 hover:opacity-100 transition-all block"
    >
      <span className={storeButtonClass}>
        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302-8.636-8.634z" />
        </svg>
        Google Play
      </span>
    </a>
  ) : (
    <button
      type="button"
      onClick={() => setStoreQrModal("playstore")}
      className="opacity-90 hover:opacity-100 transition-all block text-left"
    >
      <span className={storeButtonClass}>
        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302-8.636-8.634z" />
        </svg>
        Google Play
      </span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-6">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="p-6 text-center bg-gradient-to-b from-slate-50 to-white">
          <div className="w-16 h-16 rounded-xl mx-auto mb-3 shadow-sm overflow-hidden bg-slate-100 flex items-center justify-center">
            <Image
              src={firmLogo}
              alt={firmName}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Firm 名称凸显：下划线贴近文本，两端加长 */}
          <p className="mt-2 text-center">
            <span className="text-lg font-bold text-[#6C5CE7] tracking-wide border-b-2 border-[#6C5CE7] pb-0 px-8 inline-block">
              {firmName}
            </span>
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-700">
            invites you to join the Secure Portal
          </p>
          <p className="mt-2 text-xs text-slate-500 leading-relaxed">
            Securely track tax filings and collaborate with your professional.
          </p>
        </div>

        <div className="px-6 pb-6 pt-1 space-y-4">
          <div className="flex flex-col gap-2">
            {inviteStatus === "invalid" ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 mb-3 text-center">
                <p className="text-sm font-semibold text-red-700">
                  This invite link has expired or is no longer valid.
                </p>
                <p className="mt-1 text-xs text-red-600">
                  Please ask your tax professional to send a new invite.
                </p>
              </div>
            ) : (
              !isMobile && (
                <button
                  type="button"
                  onClick={openInWebApp}
                  className="w-full bg-slate-900 hover:bg-slate-950 text-white font-semibold py-3 rounded-xl transition-all shadow-md text-sm mb-3"
                >
                  Continue in web Platform
                </button>
              )
            )}
            {isMobile ? (
              inviteStatus === "invalid" ? (
                <div className="flex flex-col gap-1.5">
                  <p className="text-xs text-slate-600 text-center font-medium">
                    You can still download the Vouchap app below.
                  </p>
                  <div className="flex justify-center gap-2 mt-1">
                    {appStoreButton}
                    {playStoreButton}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-1.5">
                  <a
                    href={deepLinkUrl}
                    className="inline-flex items-center justify-center w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg hover:opacity-95 active:scale-[0.98] transition-all"
                  >
                    Open App
                  </a>
                  <div className="flex justify-center gap-2 mt-1">
                    {appStoreButton}
                    {playStoreButton}
                  </div>
                </div>
              )
            ) : inviteStatus === "invalid" ? (
              <div className="flex flex-col items-center gap-2">
                <div className="flex justify-center gap-2 mt-1">
                  {appStoreButton}
                  {playStoreButton}
                </div>
              </div>
            ) : (
              <>
                <p className="text-xs text-slate-500 mb-1.5">Prefer mobile? Scan to open in App</p>
                <div className="flex justify-center">
                  <div className="flex items-center gap-2">
                    <div className="bg-white p-1.5 rounded-xl border border-slate-100 flex-shrink-0">
                      {deepLinkUrl ? (
                        <img
                          src={qrCodeUrl}
                          alt="Scan to open in app"
                          width={140}
                          height={140}
                          className="rounded-lg"
                        />
                      ) : (
                        <div className="w-[140px] h-[140px] bg-slate-100 animate-pulse rounded-lg" />
                      )}
                    </div>
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      {appStoreButton}
                      {playStoreButton}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <hr className="border-slate-100" />

          <div className="space-y-3">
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
        </div>
      </div>

      <footer className="mt-4 text-center space-y-1">
        <div className="flex items-center justify-center gap-2 text-slate-500 text-[11px]">
          <span>🔒 SSL Encrypted &amp; SOC2 Compliant Storage</span>
        </div>
        <p className="text-[10px] text-slate-400 max-w-xs leading-relaxed mx-auto">
          This secure link was generated by {firmName} for official tax collaboration with you,
          powered by Vouchap.
        </p>
      </footer>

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
            className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center max-w-[280px] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-semibold text-slate-800 mb-3">
              {storeQrModal === "appstore"
                ? "Scan to open App Store"
                : "Scan to open Google Play"}
            </p>
            <p className="text-xs text-slate-500 mb-4 text-center">
              Use your phone camera to scan and go to the store.
            </p>
            <div className="bg-white p-2 rounded-xl border border-slate-200 mb-4">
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
              className="w-full py-2.5 rounded-xl text-sm font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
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
    <div className="flex gap-3 items-start">
      <div className="text-xl bg-slate-50 w-10 h-10 flex items-center justify-center rounded-lg flex-shrink-0">
        <span>{icon}</span>
      </div>
      <div className="flex-1 min-w-0 text-left">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-indigo-500">
          {kicker}
        </p>
        <h3 className="text-xs font-bold text-slate-800 mt-0.5">{title}</h3>
        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
