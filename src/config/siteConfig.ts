export const siteConfig = {
  appName: "Stick0ne",
  developerName: "Zer0",
  tagline: "Minimalist screen stickers that float directly over your Android display.",
  applicationId: "com.stick0ne.app.stick0ne",
  version: process.env.NEXT_PUBLIC_APP_VERSION?.trim() || "1.0.0",
  buildNumber: "1",
  apkSize: process.env.NEXT_PUBLIC_APK_SIZE?.trim() || "49.7 MB",
  apkExactBytes: 52078320,
  minAndroid: "Android 7.0+ (API 24+)",
  distributionChannel: "Direct APK Download",
  apkFileName: "stick0ne.apk",
  apkDownloadUrl: process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL?.trim() || "",
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
    "stick0neofficial@gmail.com",
  supportEmailPlaceholder: "support@your-domain.com",
  instagramHandle: "stick0ne_official",
  instagramUrl: "https://www.instagram.com/stick0ne_official/",
  developerInstagramHandle: "vibebyzer0",
  developerInstagramUrl: "https://www.instagram.com/vibebyzer0/",
  copyrightYear: "2026",
  navLinks: [
    { label: "Features", href: "/#features" },
    { label: "Preview", href: "/#preview" },
    { label: "Download", href: "/#download" },
    { label: "Install Guide", href: "/#install" },
    { label: "About", href: "/#about" },
    { label: "Support", href: "/#support" },
  ],
} as const;

export function hasConfiguredApkUrl(): boolean {
  return Boolean(siteConfig.apkDownloadUrl && siteConfig.apkDownloadUrl.length > 0);
}

export function hasConfiguredSupportEmail(): boolean {
  return Boolean(siteConfig.supportEmail && siteConfig.supportEmail.length > 0);
}
