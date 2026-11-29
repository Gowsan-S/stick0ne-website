import React from "react";
import {
  Layers,
  MousePointerClick,
  Move,
  Search,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import {
  CORE_FEATURES,
  STICKER_CATEGORIES,
  type FeatureItem,
} from "@/data/appContent";
import { RevealOnScroll } from "./RevealOnScroll";

function renderFeatureIcon(iconName: FeatureItem["iconName"]) {
  const iconProps = { className: "h-5 w-5" };
  switch (iconName) {
    case "layers":
      return <Layers {...iconProps} />;
    case "mouse-pointer-click":
      return <MousePointerClick {...iconProps} />;
    case "search":
      return <Search {...iconProps} />;
    case "wand-sparkles":
      return <WandSparkles {...iconProps} />;
    case "move":
      return <Move {...iconProps} />;
    case "shield-check":
      return <ShieldCheck {...iconProps} />;
  }
}

function accentClasses(accent: FeatureItem["accent"]) {
  switch (accent) {
    case "indigo":
      return "bg-indigo-50 text-indigo-600 ring-indigo-200/80";
    case "sky":
      return "bg-sky-50 text-sky-600 ring-sky-200/80";
    case "emerald":
      return "bg-emerald-50 text-emerald-600 ring-emerald-200/80";
    case "zinc":
      return "bg-zinc-100 text-zinc-900 ring-zinc-200";
  }
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-24 bg-[#FAFAFC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200/70">
              <Sparkles className="h-3.5 w-3.5" />
              Real App Capabilities
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Everything Stick0ne actually does on your phone.
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Built around a native Android floating overlay engine and a
              three-mode studio so stickers feel like part of your screen glass.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_FEATURES.map((feature, index) => (
            <RevealOnScroll key={feature.id} delayMs={index * 60}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-900/5">
                <div>
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${accentClasses(
                      feature.accent
                    )}`}
                  >
                    {renderFeatureIcon(feature.iconName)}
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-zinc-950">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-zinc-100 pt-3.5">
                  <span className="font-mono text-[11px] font-medium text-zinc-500">
                    {feature.detail}
                  </span>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        {/* Built-in Categories Overview Strip */}
        <RevealOnScroll delayMs={120}>
          <div className="mt-10 rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Built-In Sticker Catalog
                </p>
                <h3 className="mt-1 text-xl font-bold text-zinc-950">
                  48 built-in stickers across 8 categories + My Stickers
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-500">
                Includes vector art, typography badges, and emojis
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STICKER_CATEGORIES.map((category) => (
                <div
                  key={category.name}
                  className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-zinc-950">
                      {category.name}
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-700 ring-1 ring-zinc-200">
                      {category.count}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500 leading-snug">
                    {category.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
