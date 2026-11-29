import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { InstagramIcon } from "./InstagramIcon";
import { Stick0neWordmark } from "./Stick0neWordmark";

export function Footer() {
  const instagramLinks = [
    {
      handle: siteConfig.instagramHandle,
      href: siteConfig.instagramUrl,
    },
    {
      handle: siteConfig.developerInstagramHandle,
      href: siteConfig.developerInstagramUrl,
    },
  ];

  return (
    <footer className="border-t border-zinc-200 bg-[#FAFAFC]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="stick0ne-zero-hover inline-flex items-center gap-3"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950">
                <Image
                  src="/brand/stick0ne-icon.png"
                  alt="Stick0ne icon"
                  width={36}
                  height={36}
                  className="h-7 w-7 object-contain"
                />
              </span>
              <Stick0neWordmark className="h-4 w-auto text-zinc-950" />
            </Link>
            <p className="mt-3 max-w-sm text-xs sm:text-sm text-zinc-500 leading-relaxed">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-zinc-600">
            <Link href="/#features" className="hover:text-zinc-950 transition-colors">
              Features
            </Link>
            <Link href="/#preview" className="hover:text-zinc-950 transition-colors">
              App Preview
            </Link>
            <Link href="/#download" className="hover:text-zinc-950 transition-colors">
              Download APK
            </Link>
            <Link href="/#install" className="hover:text-zinc-950 transition-colors">
              Install Guide
            </Link>
            <Link href="/privacy" className="hover:text-zinc-950 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-zinc-950 transition-colors">
              Terms of Use
            </Link>
            {instagramLinks.map((ig) => (
              <a
                key={ig.handle}
                href={ig.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950 transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>@{ig.handle}</span>
              </a>
            ))}
            {siteConfig.supportEmail && (
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-zinc-700 hover:text-zinc-950 transition-colors"
              >
                {siteConfig.supportEmail}
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-200/80 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.appName} •
            Independently built by{" "}
            <span className="font-semibold text-zinc-800">
              {siteConfig.developerName}
            </span>{" "}
            (
            <a
              href={siteConfig.developerInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-700 hover:text-zinc-950 hover:underline"
            >
              @{siteConfig.developerInstagramHandle}
            </a>
            ). All rights reserved.
          </p>
          <p>
            Direct Android APK distribution ({siteConfig.applicationId}) • Not
            distributed on Google Play
          </p>
        </div>
      </div>
    </footer>
  );
}
