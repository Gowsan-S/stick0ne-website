"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ExternalLink,
  HelpCircle,
  LifeBuoy,
  Mail,
} from "lucide-react";
import { FAQ_ITEMS } from "@/data/appContent";
import { hasConfiguredSupportEmail, siteConfig } from "@/config/siteConfig";
import { InstagramIcon } from "./InstagramIcon";
import { RevealOnScroll } from "./RevealOnScroll";

export function SupportSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const emailConfigured = hasConfiguredSupportEmail();

  const socialProfiles = [
    {
      label: "Stick0ne Official Instagram",
      handle: siteConfig.instagramHandle,
      href: siteConfig.instagramUrl,
    },
    {
      label: `Developer Instagram • ${siteConfig.developerName}`,
      handle: siteConfig.developerInstagramHandle,
      href: siteConfig.developerInstagramUrl,
    },
  ];

  return (
    <section
      id="support"
      className="border-t border-zinc-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Support & Contact Placeholder */}
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200/70">
                <LifeBuoy className="h-3.5 w-3.5" />
                Contact & Support
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950">
                Questions or installation help?
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed">
                Check the common questions on the right or reach out directly
                using the support contact below.
              </p>

              <div className="mt-6 rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-950 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Support Email
                    </p>
                    {emailConfigured ? (
                      <a
                        href={`mailto:${siteConfig.supportEmail}`}
                        className="text-sm sm:text-base font-bold text-indigo-600 hover:text-indigo-700 break-all"
                      >
                        {siteConfig.supportEmail}
                      </a>
                    ) : (
                      <p className="font-mono text-xs sm:text-sm font-semibold text-zinc-900">
                        {siteConfig.supportEmailPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                {!emailConfigured && (
                  <p className="mt-4 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-600 leading-relaxed">
                    <strong>Placeholder:</strong> Replace this placeholder by
                    setting{" "}
                    <code className="font-mono text-zinc-900">
                      NEXT_PUBLIC_SUPPORT_EMAIL
                    </code>{" "}
                    in <code className="font-mono">.env.local</code> or your
                    Vercel project settings.
                  </p>
                )}

                <div className="mt-4 pt-4 border-t border-zinc-200/80 text-xs text-zinc-500 space-y-1">
                  <p>
                    When reporting an Android issue, include your device model,
                    Android version, and Stick0ne build (v{siteConfig.version}).
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {socialProfiles.map((profile) => (
                  <a
                    key={profile.handle}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-5 transition-all hover:border-zinc-300 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-950 text-white shadow-xs">
                        <InstagramIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          {profile.label}
                        </p>
                        <p className="text-sm sm:text-base font-bold text-zinc-950">
                          @{profile.handle}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700">
                      Follow
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </RevealOnScroll>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-7">
            <RevealOnScroll delayMs={100}>
              <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 mb-4">
                <HelpCircle className="h-4 w-4 text-indigo-600" />
                Frequently Asked Questions
              </div>

              <div className="space-y-3">
                {FAQ_ITEMS.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-zinc-200/90 bg-[#FAFAFC] overflow-hidden transition-colors hover:border-zinc-300"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaq(isOpen ? null : index)
                        }
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-zinc-950">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-zinc-950" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-zinc-600 leading-relaxed border-t border-zinc-200/60 pt-3 bg-white">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
