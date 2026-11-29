import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { hasConfiguredSupportEmail, siteConfig } from "@/config/siteConfig";

export const metadata = {
  title: `Terms of Use (Placeholder) — ${siteConfig.appName}`,
  description: `Terms of Use placeholder for the ${siteConfig.appName} Android application and website.`,
};

export default function TermsPage() {
  const emailConfigured = hasConfiguredSupportEmail();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFC]">
      <Navbar />
      <main className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {siteConfig.appName} Home
          </Link>

          <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10 shadow-xs">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-900">
              <FileText className="h-3.5 w-3.5" />
              Placeholder Legal Document — Customize Before Production Launch
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950">
              Terms of Use
            </h1>
            <p className="mt-2 text-xs text-zinc-500">
              Application: {siteConfig.appName} ({siteConfig.applicationId}) •
              Placeholder Template
            </p>

            <div className="mt-8 space-y-6 text-sm text-zinc-700 leading-relaxed">
              <section>
                <h2 className="text-base font-bold text-zinc-950">
                  1. Placeholder Notice
                </h2>
                <p className="mt-2">
                  These Terms of Use are a template placeholder for{" "}
                  <strong>{siteConfig.appName}</strong>. Please review and
                  update them with your governing law, ownership details, and
                  effective date prior to public distribution.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-zinc-950">
                  2. Direct APK Distribution
                </h2>
                <p className="mt-2">
                  {siteConfig.appName} for Android (
                  <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs">
                    {siteConfig.applicationId}
                  </code>
                  ) is distributed directly via APK download from this website
                  and is not provided through Google Play Store. Users are
                  responsible for ensuring they download the installer solely
                  from the official {siteConfig.appName} site.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-zinc-950">
                  3. User-Created Stickers &amp; Device Permissions
                </h2>
                <p className="mt-2">
                  You retain responsibility for any photos, doodles, or custom
                  text badges you import or create within Stick0ne. Screen
                  overlay features require explicit permission from you in
                  Android system settings and can be disabled or removed at any
                  time inside the app or Android Settings.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-zinc-950">
                  4. Support Contact
                </h2>
                <p className="mt-2">
                  Questions regarding these terms:{" "}
                  {emailConfigured ? (
                    <a
                      href={`mailto:${siteConfig.supportEmail}`}
                      className="font-semibold text-indigo-600 hover:underline"
                    >
                      {siteConfig.supportEmail}
                    </a>
                  ) : (
                    <span className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded">
                      {siteConfig.supportEmailPlaceholder} (placeholder)
                    </span>
                  )}
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
