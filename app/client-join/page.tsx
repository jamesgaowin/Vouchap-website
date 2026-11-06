"use client";

import { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const PLATFORM_BASE = "https://portalflow.aim.link";

// Web 端：Client 邀请流程的实际入口路径，可通过环境变量覆盖
const WEB_CLIENT_SETUP_PATH = "/portal/join";

const SUPABASE_URL =
  typeof process !== "undefined" ? process.env.NEXT_PUBLIC_SUPABASE_URL : undefined;
const SUPABASE_ANON_KEY =
  typeof process !== "undefined" ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY : undefined;


type InviteStatus = "unknown" | "valid" | "invalid";

function ClientJoinContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const firmNameParam =
    searchParams.get("firmName") ||
    searchParams.get("firm_name") ||
    searchParams.get("firm") ||
    "";
  const firmLogo = searchParams.get("logo") || "/logo.png?v=20261106";

  // 邀请链接一定来自 firm，无参数时用通用称呼确保标题始终打出 firm 名称
  const firmName = firmNameParam.trim() || "Your tax firm";
  const [inviteStatus, setInviteStatus] = useState<InviteStatus>("unknown");

  useEffect(() => {
    const trimmed = token.trim();
    if (!trimmed) {
      setInviteStatus("invalid");
      return;
    }
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      setInviteStatus("valid");
      return;
    }
    let cancelled = false;
    const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    (async () => {
      try {
        const { data, error } = await client.rpc("provider_get_consumer_invite_info", {
          p_token: trimmed,
        });
        if (cancelled) return;
        const rows = Array.isArray(data) ? data : data ? [data] : [];
        setInviteStatus(error || rows.length === 0 ? "invalid" : "valid");
      } catch {
        if (!cancelled) setInviteStatus("invalid");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const openInWebApp = () => {
    const query = token.trim().length > 0 ? `?token=${encodeURIComponent(token.trim())}` : "";
    window.location.href = `${PLATFORM_BASE}${WEB_CLIENT_SETUP_PATH}${query}`;
  };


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
              className="h-full w-full rounded-[22%] object-cover"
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
              <button
                type="button"
                onClick={openInWebApp}
                className="w-full bg-slate-900 hover:bg-slate-950 text-white font-semibold py-3 rounded-xl transition-all shadow-md text-sm mb-3"
              >
                Continue
              </button>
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
          powered by Portalflow.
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
