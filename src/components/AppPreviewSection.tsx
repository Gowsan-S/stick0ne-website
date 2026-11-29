"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MonitorSmartphone,
} from "lucide-react";
import { APP_SCREENSHOTS } from "@/data/appContent";
import { RevealOnScroll } from "./RevealOnScroll";

export function AppPreviewSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = APP_SCREENSHOTS[selectedIndex];

  const goPrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? APP_SCREENSHOTS.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setSelectedIndex((prev) =>
      prev === APP_SCREENSHOTS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="preview"
      className="border-y border-zinc-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-200/70">
                <MonitorSmartphone className="h-3.5 w-3.5" />
                Real App Screenshots
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Inside Stick0ne, screen by screen.
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed">
                Every preview below is an authentic screenshot captured directly
                from the Stick0ne Flutter application.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="min-w-[4.5rem] text-center font-mono text-xs font-semibold text-zinc-500">
                {selectedIndex + 1} / {APP_SCREENSHOTS.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screenshot"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Main Interactive Stage */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Screen selector list */}
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-2">
            {APP_SCREENSHOTS.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full text-left rounded-2xl border px-4 py-3 transition-all cursor-pointer ${
                    isSelected
                      ? "border-indigo-300 bg-indigo-50/70 shadow-xs"
                      : "border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-100/70 hover:border-zinc-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-bold ${
                        isSelected ? "text-indigo-950" : "text-zinc-900"
                      }`}
                    >
                      {item.tabLabel}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                        isSelected
                          ? "bg-indigo-600 text-white"
                          : "bg-white text-zinc-500 ring-1 ring-zinc-200"
                      }`}
                    >
                      {item.group}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-500 line-clamp-1">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Center: High-craft phone preview */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[3.2rem] bg-gradient-to-b from-indigo-100/80 via-sky-100/60 to-transparent blur-2xl"
              />
              <div className="relative w-[256px] sm:w-[274px] rounded-[2.7rem] bg-zinc-950 p-2.5 shadow-2xl shadow-zinc-950/20 ring-1 ring-zinc-900/15">
                <div className="overflow-hidden rounded-[2.1rem] bg-black aspect-[393/852]">
                  <Image
                    key={active.id}
                    src={active.imageSrc}
                    alt={active.imageAlt}
                    width={393}
                    height={852}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Active screen details */}
          <div className="lg:col-span-4 order-3">
            <div className="rounded-3xl border border-zinc-200/90 bg-[#FAFAFC] p-6 sm:p-7">
              <span className="inline-flex rounded-full bg-zinc-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                {active.group}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-zinc-950">
                {active.title}
              </h3>
              <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                {active.subtitle}
              </p>

              <ul className="mt-5 space-y-3">
                {active.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-zinc-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="leading-snug">{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-zinc-200/80 flex items-center justify-between text-xs text-zinc-500">
                <span>Authentic 393×852 capture</span>
                <a
                  href="#download"
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Get the APK →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="mt-10 grid grid-cols-4 sm:grid-cols-8 gap-2.5">
          {APP_SCREENSHOTS.map((shot, idx) => {
            const activeThumb = idx === selectedIndex;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group overflow-hidden rounded-2xl border p-1 transition-all cursor-pointer ${
                  activeThumb
                    ? "border-indigo-600 bg-indigo-50 ring-2 ring-indigo-600/20"
                    : "border-zinc-200 bg-zinc-50 hover:border-zinc-300"
                }`}
              >
                <div className="overflow-hidden rounded-xl bg-black aspect-[393/852]">
                  <Image
                    src={shot.imageSrc}
                    alt={shot.tabLabel}
                    width={196}
                    height={426}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span
                  className={`mt-1.5 block truncate text-center text-[10px] font-semibold ${
                    activeThumb ? "text-indigo-700" : "text-zinc-600"
                  }`}
                >
                  {shot.tabLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
