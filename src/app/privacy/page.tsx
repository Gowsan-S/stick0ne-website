import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { hasConfiguredSupportEmail, siteConfig } from "@/config/siteConfig";

export const metadata = {
  title: `Privacy Policy (Placeholder) — ${siteConfig.appName}`,
  description: `Privacy Policy placeholder for the ${siteConfig.appName} Android application.`,
};

export default function PrivacyPolicyPage() {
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
              <Shield className="h-3.5 w-3.5" />
              Placeholder Legal Document — Customize Before Production Launch
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs text-zinc-500">
              Application: {siteConfig.appName} ({siteConfig.applicationId}) •
              Placeholder Template
            </p>

            <div className="mt-8 space-y-6 text-sm text-zinc-700 leading-relaxed">
              <section>
                <h2 className="text-base font-bold text-zinc-950">
                  1. Overview
                </h2>
                <p className="mt-2">
                  This page is a placeholder Privacy Policy for{" "}
                  <strong>{siteConfig.appName}</strong>. Update this text with
                  your legal name or organization details and effective date
                  before publishing publicly.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-zinc-950">
                  2. Local-Only Data Storage
                </h2>
                <p className="mt-2">
                  Based on the Stick0ne Android application implementation, user
                  creations—including custom doodles, text badges, photo
                  cutouts, saved canvas layouts, active overlay images, and
                  optional creator profile details—are stored locally on the
                  user&apos;s device using Android app storage and{" "}
                  <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs">
                    SharedPreferences
                  </code>
                  . Stick0ne does not require account registration.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-zinc-950">
                  3. Android Device Permissions Used
                </h2>
                <ul className="mt-2 list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Display over other apps (SYSTEM_ALERT_WINDOW):</strong>{" "}
                    Used solely to render your chosen transparent sticker
                    overlay on top of the screen.
                  </li>
                  <li>
                    <strong>Photos / Media / Camera:</strong> Requested only
                    when you choose to import or capture a photo to turn into a
                    custom sticker.
                  </li>
                  <li>
                    <strong>
                      Foreground Service &amp; Boot Completed:
                    </strong>{" "}
                    Used to keep your active screen sticker overlay running
                    and restore it automatically after a device restart when
                    enabled.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-base font-bold text-zinc-950">
                  4. Contact Information
                </h2>
                <p className="mt-2">
                  Privacy inquiries contact:{" "}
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
