import React from "react";
import Image from "next/image";
import { Cpu, Lock, Palette, Smartphone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { RevealOnScroll } from "./RevealOnScroll";

const PRINCIPLES = [
  {
    icon: Lock,
    title: "In-App Editing Only",
    text: "Outside Stick0ne, stickers stay locked in place so they never interrupt scrolling, typing, or gaming. Reopen the app anytime to move or remove them.",
  },
  {
    icon: Palette,
    title: "Monochrome Minimalist UI",
    text: "Inside Stick0ne, an OLED pure-black interface with frosted glass capsules keeps full focus on your stickers and transparent layout.",
  },
  {
    icon: Cpu,
    title: "Flutter + Native Android",
    text: "Built with Flutter & Dart for smooth canvas gestures and paired with a native Kotlin WindowManager service for crisp full-screen overlays.",
  },
  {
    icon: Smartphone,
    title: "Local-First by Design",
    text: "Custom doodles, photo cutouts, saved layouts, and your optional creator profile remain stored privately on your Android device.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#FAFAFC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Visual showcase column */}
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <div className="relative mx-auto max-w-sm rounded-[2.2rem] border border-zinc-200 bg-white p-5 shadow-lg shadow-zinc-900/5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="overflow-hidden rounded-2xl bg-black border border-zinc-200/80 aspect-[393/852]">
                    <Image
                      src="/screenshots/opening-splash.png"
                      alt="Stick0ne startup screen showing spinning zero mark"
                      width={393}
                      height={852}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-black border border-zinc-200/80 aspect-[393/852]">
                    <Image
                      src="/screenshots/active-overlay.png"
                      alt="Stick0ne active canvas state"
                      width={393}
                      height={852}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between px-1 text-xs text-zinc-500">
                  <span className="font-semibold text-zinc-900">
                    Built solo by {siteConfig.developerName}
                  </span>
                  <span>Simple • Fun • Fixed in Place</span>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Narrative & Principles */}
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <span className="inline-flex items-center rounded-full bg-zinc-200/80 px-3 py-1 text-xs font-semibold text-zinc-800">
                About Stick0ne • Solo Project by {siteConfig.developerName}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Designed to personalize your phone screen without getting in your
                way.
              </h2>
              <p className="mt-4 text-base text-zinc-600 leading-relaxed">
                Stick0ne is independently built by one person — solo developer{" "}
                <strong className="font-semibold text-zinc-900">
                  {siteConfig.developerName}
                </strong>{" "}
                (
                <a
                  href={siteConfig.developerInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  @{siteConfig.developerInstagramHandle}
                </a>
                ) — with a straightforward goal: give Android users a clean,
                creative way to stick favorite graphics, handwritten doodles,
                text badges, and personal photo cutouts directly onto their
                screen while maintaining full control over placement and
                transparency.
              </p>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed">
                Instead of forcing you to bake stickers permanently into a
                static wallpaper image, Stick0ne floats them seamlessly over
                your home screen and apps—then locks touch input so your phone
                works naturally underneath.
              </p>
            </RevealOnScroll>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <RevealOnScroll key={item.title} delayMs={idx * 60}>
                    <div className="h-full rounded-2xl border border-zinc-200/90 bg-white p-4 sm:p-5">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-zinc-950">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
