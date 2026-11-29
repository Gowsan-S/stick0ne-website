"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Info,
  ShieldCheck,
  X,
} from "lucide-react";
import { hasConfiguredApkUrl, siteConfig } from "@/config/siteConfig";

interface DownloadButtonProps {
  variant?: "accent" | "dark" | "compact";
  label?: string;
  className?: string;
}

export function DownloadButton({
  variant = "accent",
  label = "Download APK",
  className = "",
}: DownloadButtonProps) {
  const [showPendingModal, setShowPendingModal] = useState(false);
  const [copiedVar, setCopiedVar] = useState(false);

  const isConfigured = hasConfiguredApkUrl();

  const variantClasses = {
    accent:
      "bg-gradient-to-r from-indigo-600 via-indigo-600 to-sky-600 text-white shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30 hover:-translate-y-0.5 px-6 py-3.5 text-sm sm:text-base font-semibold rounded-full",
    dark: "bg-zinc-950 text-white shadow-md shadow-zinc-950/15 hover:bg-zinc-800 hover:-translate-y-0.5 px-6 py-3.5 text-sm sm:text-base font-semibold rounded-full",
    compact:
      "bg-zinc-950 text-white hover:bg-zinc-800 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full shadow-sm",
  }[variant];

  const handleCopyEnv = async () => {
    try {
      await navigator.clipboard.writeText(
        "NEXT_PUBLIC_APK_DOWNLOAD_URL=https://github.com/Gowsan-S/stick0ne-website/releases/download/v1.0.0/stick0ne.apk"
      );
      setCopiedVar(true);
      setTimeout(() => setCopiedVar(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  if (isConfigured) {
    return (
      <a
        href={siteConfig.apkDownloadUrl}
        download={siteConfig.apkFileName}
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${variantClasses} ${className}`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPendingModal(true)}
        className={`inline-flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${variantClasses} ${className}`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </button>

      {showPendingModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apk-pending-title"
          onClick={() => setShowPendingModal(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-zinc-200 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowPendingModal(false)}
              aria-label="Close download configuration dialog"
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-4">
              <Info className="w-3.5 h-3.5" />
              APK Hosting URL Pending
            </div>

            <h3
              id="apk-pending-title"
              className="text-xl font-bold text-zinc-950 tracking-tight"
            >
              Direct APK Download Not Linked Yet
            </h3>

            <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
              This website distributes <strong>{siteConfig.appName}</strong>{" "}
              exclusively as a direct Android APK (not on Google Play). The
              final APK download link is kept configurable so no APK binary is
              committed to GitHub.
            </p>

            <div className="mt-4 rounded-2xl bg-zinc-50 border border-zinc-200 p-4 space-y-2 text-xs text-zinc-700">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Application ID</span>
                <span className="font-mono font-semibold text-zinc-900">
                  {siteConfig.applicationId}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Version</span>
                <span className="font-semibold text-zinc-900">
                  v{siteConfig.version} (Build {siteConfig.buildNumber})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Release APK Size</span>
                <span className="font-semibold text-zinc-900">
                  {siteConfig.apkSize}
                </span>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-zinc-700 mb-1.5">
                For the site owner — set your hosted APK URL in{" "}
                <code className="font-mono bg-zinc-100 px-1.5 py-0.5 rounded">
                  .env.local
                </code>{" "}
                or Vercel Environment Variables:
              </p>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-zinc-950 text-zinc-100 px-3.5 py-2.5 text-xs font-mono">
                <span className="truncate">
                  NEXT_PUBLIC_APK_DOWNLOAD_URL=https://...
                </span>
                <button
                  type="button"
                  onClick={handleCopyEnv}
                  className="inline-flex items-center gap-1 shrink-0 text-sky-300 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedVar ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                <ShieldCheck className="w-4 h-4" />
                Release-signed Android build ready
              </div>
              <a
                href="#install"
                onClick={() => setShowPendingModal(false)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Read Install Guide
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
