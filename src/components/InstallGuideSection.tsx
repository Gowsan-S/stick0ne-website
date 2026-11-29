import React from "react";
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { INSTALL_STEPS } from "@/data/appContent";
import { siteConfig } from "@/config/siteConfig";
import { RevealOnScroll } from "./RevealOnScroll";

export function InstallGuideSection() {
  return (
    <section
      id="install"
      className="border-t border-zinc-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
              <BookOpenCheck className="h-3.5 w-3.5" />
              Beginner-Friendly Guide
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              How to install Stick0ne APK on Android.
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Installing an app directly via APK takes under a minute. Follow
              these five safe steps on your Android phone.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Step-by-step cards */}
          <div className="lg:col-span-8 space-y-4">
            {INSTALL_STEPS.map((item, idx) => (
              <RevealOnScroll key={item.step} delayMs={idx * 50}>
                <div className="rounded-3xl border border-zinc-200/90 bg-[#FAFAFC] p-5 sm:p-6 transition-colors hover:border-zinc-300">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 font-mono text-sm font-bold text-white shadow-xs">
                      {item.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                        {item.description}
                      </p>
                      {item.tip && (
                        <div className="mt-3 flex items-start gap-2 rounded-2xl border border-indigo-200/70 bg-indigo-50/70 px-3.5 py-2.5 text-xs text-indigo-950">
                          <AlertCircle className="h-4 w-4 shrink-0 text-indigo-600 mt-0.5" />
                          <span className="leading-relaxed">{item.tip}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Right sidebar: Safe APK Verification Checklist */}
          <div className="lg:col-span-4">
            <RevealOnScroll delayMs={140}>
              <div className="sticky top-24 space-y-5">
                <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-zinc-950">
                    Safe Installation Checklist
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                    New to direct APK installs? Keep these quick safety habits
                    in mind:
                  </p>

                  <ul className="mt-5 space-y-3.5 text-sm text-zinc-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>
                        Download only from this official{" "}
                        <strong>{siteConfig.appName}</strong> page.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>
                        Verify the package ID shown during installation matches{" "}
                        <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs text-zinc-900">
                          {siteConfig.applicationId}
                        </code>
                        .
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>
                        Confirm the file size is around{" "}
                        <strong>{siteConfig.apkSize}</strong> for v
                        {siteConfig.version}.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>
                        Optional: turn off{" "}
                        <em>&ldquo;Install unknown apps&rdquo;</em> for your
                        browser once Stick0ne is installed.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-5 text-xs text-amber-950 leading-relaxed">
                  <p className="font-bold text-sm text-amber-950">
                    About &ldquo;Appear on top&rdquo; Permission
                  </p>
                  <p className="mt-1.5">
                    Android protects screen overlays carefully. Stick0ne only
                    uses this permission to render your chosen transparent
                    stickers over your display with touch pass-through enabled.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
