import React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  FileArchive,
  PackageCheck,
  ShieldAlert,
  Smartphone,
} from "lucide-react";
import { hasConfiguredApkUrl, siteConfig } from "@/config/siteConfig";
import { DownloadButton } from "./DownloadButton";
import { Stick0neWordmark } from "./Stick0neWordmark";
import { RevealOnScroll } from "./RevealOnScroll";

export function DownloadSection() {
  const apkConfigured = hasConfiguredApkUrl();

  return (
    <section
      id="download"
      className="border-t border-zinc-200/80 py-20 sm:py-24 bg-[#FAFAFC]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-white p-6 sm:p-10 lg:p-12 shadow-xl shadow-zinc-900/5">
            {/* Subtle top-right gradient accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-100 via-sky-100 to-transparent blur-3xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left side: Identity + Direct APK disclaimer */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-3.5 py-1 text-xs font-semibold text-white">
                  <PackageCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Direct Android APK Distribution
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 p-2 shadow-md ring-1 ring-zinc-900/10">
                    <Image
                      src="/brand/stick0ne-icon.png"
                      alt="Stick0ne Android App Icon"
                      width={56}
                      height={56}
                      className="h-12 w-12 object-contain"
                    />
                  </div>
                  <div>
                    <Stick0neWordmark className="h-5 sm:h-6 w-auto text-zinc-950" />
                    <p className="mt-1 text-sm font-medium text-zinc-500">
                      Independently developed by {siteConfig.developerName} • Release-Signed Android Build
                    </p>
                  </div>
                </div>

                <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">
                  Download Stick0ne directly for Android.
                </h2>

                <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Stick0ne is distributed exclusively through direct APK
                  download from this official website and is{" "}
                  <strong className="font-semibold text-zinc-900">
                    not published on Google Play Store
                  </strong>
                  . The build is release-signed under package ID{" "}
                  <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-900">
                    {siteConfig.applicationId}
                  </code>
                  .
                </p>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                  <DownloadButton
                    variant="accent"
                    label={`Download Stick0ne APK (${siteConfig.apkSize})`}
                  />
                  <a
                    href="#install"
                    className="text-sm font-semibold text-zinc-700 hover:text-zinc-950 underline decoration-zinc-300 underline-offset-4 text-center sm:text-left"
                  >
                    Need help installing? View 5-step guide
                  </a>
                </div>

                {!apkConfigured && (
                  <div className="mt-5 inline-flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                    <span>
                      <strong>Hosting URL configurable:</strong> Set{" "}
                      <code className="font-mono font-semibold">
                        NEXT_PUBLIC_APK_DOWNLOAD_URL
                      </code>{" "}
                      in <code className="font-mono">.env.local</code> or Vercel
                      Environment Variables once your APK host link is ready.
                    </span>
                  </div>
                )}
              </div>

              {/* Right side: Confirmed package metadata */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-5 sm:p-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Confirmed Release Details
                  </h3>

                  <dl className="mt-4 divide-y divide-zinc-200/80 text-sm">
                    <div className="flex items-center justify-between py-3 gap-4">
                      <dt className="text-zinc-500">App Name</dt>
                      <dd className="font-bold text-zinc-950">
                        {siteConfig.appName}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between py-3 gap-4">
                      <dt className="flex items-center gap-2 text-zinc-500">
                        <Smartphone className="h-4 w-4 text-indigo-600" />
                        App Version
                      </dt>
                      <dd className="font-bold text-zinc-950">
                        v{siteConfig.version} (Build {siteConfig.buildNumber})
                      </dd>
                    </div>

                    <div className="flex items-center justify-between py-3 gap-4">
                      <dt className="flex items-center gap-2 text-zinc-500">
                        <FileArchive className="h-4 w-4 text-sky-600" />
                        APK File Size
                      </dt>
                      <dd className="font-bold text-zinc-950">
                        {siteConfig.apkSize}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between py-3 gap-4">
                      <dt className="text-zinc-500">Developer</dt>
                      <dd className="font-bold text-zinc-950">
                        {siteConfig.developerName} (Solo Developer)
                      </dd>
                    </div>

                    <div className="flex items-center justify-between py-3 gap-4">
                      <dt className="text-zinc-500">Package ID</dt>
                      <dd className="font-mono text-xs font-semibold text-zinc-900 truncate">
                        {siteConfig.applicationId}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between py-3 gap-4">
                      <dt className="text-zinc-500">Compatibility</dt>
                      <dd className="font-semibold text-zinc-950">
                        {siteConfig.minAndroid}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between py-3 gap-4">
                      <dt className="text-zinc-500">Signature Status</dt>
                      <dd className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        Release-Signed
                      </dd>
                    </div>

                    <div className="flex items-center justify-between pt-3 gap-4">
                      <dt className="text-zinc-500">Store Availability</dt>
                      <dd className="font-semibold text-zinc-900">
                        Direct APK Only
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
