"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { DownloadButton } from "./DownloadButton";
import { Stick0neWordmark } from "./Stick0neWordmark";

const HERO_PRIMARY_TABS = [
  {
    id: "explore",
    label: "Explore",
    caption: "48 stickers across 8 packs",
    src: "/screenshots/explore.png",
    alt: "Stick0ne explore library with search bar and category pills",
  },
  {
    id: "create",
    label: "Create",
  },
  {
    id: "canvas",
    label: "Canvas",
    caption: "2-finger scale, rotate & opacity",
    src: "/screenshots/canvas.png",
    alt: "Stick0ne placement canvas showing Mono Star sticker and transparency slider",
  },
] as const;

const CREATE_SUB_TABS = [
  {
    id: "doodle",
    label: "Doodle",
    caption: "Custom monochrome brush studio",
    src: "/screenshots/create-doodle.png",
    alt: "Stick0ne monochrome doodle studio screen",
  },
  {
    id: "badge",
    label: "Badge",
    caption: "Custom typography text badges",
    src: "/screenshots/create-badge.png",
    alt: "Stick0ne text badge creator with inset style selector",
  },
  {
    id: "photo",
    label: "Photo",
    caption: "Photo import & custom cutouts",
    src: "/screenshots/create-photo.png",
    alt: "Stick0ne photo import and cutout studio screen",
  },
] as const;

export function HeroSection() {
  const [activeTab, setActiveTab] =
    useState<(typeof HERO_PRIMARY_TABS)[number]["id"]>("explore");
  const [activeCreateTab, setActiveCreateTab] =
    useState<(typeof CREATE_SUB_TABS)[number]["id"]>("doodle");

  const current =
    activeTab === "create"
      ? (CREATE_SUB_TABS.find((s) => s.id === activeCreateTab) ??
          CREATE_SUB_TABS[0])
      : activeTab === "canvas"
        ? HERO_PRIMARY_TABS[2]
        : HERO_PRIMARY_TABS[0];

  return (
    <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white">
      {/* Ambient light radial glow & subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-100/80 via-sky-100/60 to-emerald-50/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5">
              <Stick0neWordmark
                spinZero
                className="h-6 sm:h-7 w-auto text-zinc-950"
              />
              <span className="text-xs sm:text-sm font-medium text-zinc-500">
                · Developed solo by{" "}
                <a
                  href={siteConfig.developerInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-zinc-900 hover:text-indigo-600 transition-colors"
                >
                  {siteConfig.developerName}
                </a>
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Stickers that float{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-600 bg-clip-text text-transparent">
                directly on your screen glass.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-zinc-600 leading-relaxed">
              Stick0ne lets you explore curated packs, draw monochrome doodles,
              create text badges, or cut out photos—and stick them transparently
              above your Android launcher and apps without altering your
              wallpaper.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <DownloadButton
                variant="accent"
                label={`Download APK (v${siteConfig.version})`}
                className="w-full sm:w-auto"
              />
              <a
                href="#preview"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-zinc-900 shadow-xs hover:bg-zinc-50 hover:border-zinc-400 transition-all"
              >
                <span>Preview App Screens</span>
                <ArrowRight className="h-4 w-4 text-zinc-500" />
              </a>
            </div>

            {/* Verified factual build pills */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/70 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
                  <Smartphone className="h-3.5 w-3.5 text-indigo-600" />
                  Platform
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-bold text-zinc-900">
                  {siteConfig.minAndroid}
                </div>
              </div>
              <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/70 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Build Size
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-bold text-zinc-900">
                  {siteConfig.apkSize} APK
                </div>
              </div>
              <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/70 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
                  <Layers className="h-3.5 w-3.5 text-sky-600" />
                  Distribution
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-bold text-zinc-900">
                  Direct APK Only
                </div>
              </div>
              <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/70 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
                  <CheckCircle2 className="h-3.5 w-3.5 text-zinc-700" />
                  Storage
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-bold text-zinc-900">
                  100% On-Device
                </div>
              </div>
            </div>
          </div>

          {/* Right interactive phone preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative flex items-center justify-center">
              {/* Soft halo behind device */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-[3rem] bg-gradient-to-tr from-indigo-200/60 via-sky-200/50 to-emerald-100/50 blur-2xl"
              />

              {/* Phone hardware frame housing genuine 393x852 screenshot */}
              <div className="relative z-10 w-[262px] sm:w-[286px] rounded-[2.75rem] bg-zinc-950 p-2.5 shadow-2xl shadow-zinc-950/25 ring-1 ring-zinc-900/15">
                <div className="relative overflow-hidden rounded-[2.15rem] bg-black aspect-[393/852]">
                  <Image
                    key={current.id}
                    src={current.src}
                    alt={current.alt}
                    width={393}
                    height={852}
                    priority
                    className="h-full w-full object-cover transition-opacity duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Quick switcher pills: Explore -> Create (Doodle, Badge, Photo) -> Canvas */}
            <div className="mt-5 flex flex-col items-center gap-2.5">
              <div
                role="tablist"
                aria-label="Hero app screen switcher"
                className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 p-1.5 shadow-xs"
              >
                {HERO_PRIMARY_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-zinc-950 text-white shadow-xs"
                          : "text-zinc-600 hover:text-zinc-950 hover:bg-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeTab === "create" && (
                <div
                  role="tablist"
                  aria-label="Create mode switcher"
                  className="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50/70 p-1 shadow-xs"
                >
                  {CREATE_SUB_TABS.map((sub) => {
                    const subActive = sub.id === activeCreateTab;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        role="tab"
                        aria-selected={subActive}
                        onClick={() => setActiveCreateTab(sub.id)}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                          subActive
                            ? "bg-indigo-600 text-white shadow-xs"
                            : "text-indigo-900/70 hover:text-indigo-950 hover:bg-white/80"
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <p className="text-xs text-zinc-500 font-medium">
                {current.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
