export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  iconName:
    | "layers"
    | "mouse-pointer-click"
    | "search"
    | "wand-sparkles"
    | "move"
    | "shield-check";
  accent: "indigo" | "sky" | "emerald" | "zinc";
}

export interface StickerCategoryItem {
  name: string;
  count: string;
  note: string;
}

export interface InstallStep {
  step: string;
  title: string;
  description: string;
  tip?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: "overlay-engine",
    title: "Sticks Directly to Screen Glass",
    description:
      "Stickers render as a 100% transparent overlay above your launcher and apps using Android's WindowManager—your existing wallpaper stays completely untouched.",
    detail: "TYPE_APPLICATION_OVERLAY • Transparent PNG",
    iconName: "layers",
    accent: "indigo",
  },
  {
    id: "touch-passthrough",
    title: "Touch Pass-Through & Fixed Lock",
    description:
      "Taps, swipes, and app launches pass straight through stickers to the icons underneath. Once stuck, stickers cannot shift unless you reopen Stick0ne.",
    detail: "FLAG_NOT_TOUCHABLE • In-App Editing Only",
    iconName: "mouse-pointer-click",
    accent: "sky",
  },
  {
    id: "explore-library",
    title: "48 Curated Stickers & Live Search",
    description:
      "Explore vector artwork, typography badges, and emojis across Minimal, Kawaii, Aesthetic, Retro, Cyberpunk, Nature, Typography, and Emoji packs.",
    detail: "8 Built-in Categories + My Stickers",
    iconName: "search",
    accent: "zinc",
  },
  {
    id: "creator-studio",
    title: "3-Mode Custom Sticker Studio",
    description:
      "Sketch monochrome doodles (2pt–22pt), type crisp text badges in three inset styles, or cut photos using Freehand Lasso, Circle, Rounded, and Crop modes.",
    detail: "Doodle • Badge • Photo Cutter",
    iconName: "wand-sparkles",
    accent: "indigo",
  },
  {
    id: "precision-canvas",
    title: "Two-Finger Precision Canvas",
    description:
      "Drag with one finger, pinch to resize from 20% to 400%, rotate freely with a second finger anywhere on the canvas, and tune opacity from 5% to 100%.",
    detail: "Live Scale & Angle Readout",
    iconName: "move",
    accent: "sky",
  },
  {
    id: "reliable-service",
    title: "Reboot Restore & Local-Only Profile",
    description:
      "Runs a lightweight Android foreground service that restores stickers after reboot, hides in landscape mode, assists Xiaomi MIUI/HyperOS setup, and saves locally.",
    detail: "No Account Required • On-Device Storage",
    iconName: "shield-check",
    accent: "emerald",
  },
];

export const STICKER_CATEGORIES: StickerCategoryItem[] = [
  { name: "Minimal", count: "11", note: "Mono Star, Barcode Tag, Optic Cross, Saturn" },
  { name: "Emoji", count: "10", note: "Curated classics from sparkles to crescent moon" },
  { name: "Typography", count: "9", note: "STICK0NE, SYS.OVERLAY, OFFLINE, DREAMER" },
  { name: "Cyberpunk", count: "5", note: "Acid Smile, Equalizer Wave, Y2K Butterfly" },
  { name: "Kawaii", count: "4", note: "Happy Star, Soft Cloud, Cosmic Kitty" },
  { name: "Aesthetic", count: "4", note: "Pixel Heart, Sunset Horizon, Neon Crystal" },
  { name: "Nature", count: "3", note: "Magic Mushroom, Cozy Plant, Matcha Latte" },
  { name: "Retro", count: "2", note: "Mixtape 90s & Retro Arcade" },
];

export const INSTALL_STEPS: InstallStep[] = [
  {
    step: "01",
    title: "Download the Stick0ne APK",
    description:
      "Tap the Download APK button above on your Android phone to save the release-signed Stick0ne installer directly from this website.",
    tip: "Stick0ne is distributed exclusively via direct APK—it is not listed on Google Play Store.",
  },
  {
    step: "02",
    title: "Open the Downloaded File",
    description:
      "Tap the completed download notification in your browser, or open your phone's Files / Downloads app and tap the Stick0ne .apk file.",
  },
  {
    step: "03",
    title: "Allow \"Install unknown apps\"",
    description:
      "Android asks permission the first time you install an app outside Play Store. Tap Settings on the prompt, toggle on \"Allow from this source\" for your browser or Files app, then go back.",
    tip: "You can turn this toggle back off right after installing if you prefer.",
  },
  {
    step: "04",
    title: "Confirm & Install Stick0ne",
    description:
      "Tap Install and wait a few seconds for Android to verify the signed package (com.stick0ne.app.stick0ne). Once finished, tap Open.",
  },
  {
    step: "05",
    title: "Grant \"Appear on top\" Overlay Permission",
    description:
      "When you tap Stick to Screen for the first time, Android opens system settings so you can enable \"Appear on top\" (Display over other apps). This lets stickers float transparently above your home screen.",
    tip: "Using Xiaomi, Redmi, or POCO (MIUI / HyperOS)? Stick0ne detects your device and gives you a direct \"Xiaomi Setup\" shortcut to enable \"Display pop-up windows while running in the background\".",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Why isn't Stick0ne on Google Play Store?",
    answer:
      "Stick0ne is distributed directly as a release-signed Android APK from this official website so updates and builds reach users directly without Google Play distribution.",
  },
  {
    question: "Will Stick0ne replace or change my wallpaper?",
    answer:
      "No. Stick0ne uses Android's transparent WindowManager screen overlay (TYPE_APPLICATION_OVERLAY) to float stickers above your display. Your existing home screen and lock screen wallpapers remain completely untouched.",
  },
  {
    question: "Can I accidentally drag or tap a sticker while using other apps?",
    answer:
      "No. Stick0ne attaches FLAG_NOT_TOUCHABLE and FLAG_NOT_FOCUSABLE to the live overlay so all taps, swipes, and gestures pass cleanly through to your apps and icons. Open Stick0ne anytime to reposition, adjust transparency, or remove stickers.",
  },
  {
    question: "Why does Stick0ne show a quiet notification when stickers are active?",
    answer:
      "Modern Android versions require apps that maintain a persistent screen overlay to run a foreground service with a low-priority notification. Tapping \"Stick0ne • Stuck on Screen\" also serves as a quick shortcut back to the editor.",
  },
  {
    question: "What happens if I rotate my phone or restart it?",
    answer:
      "Stick0ne automatically hides the portrait overlay when your screen switches to landscape so stickers never stretch or distort, and its boot receiver restores your stuck stickers automatically after a phone restart.",
  },
  {
    question: "Does Stick0ne collect my photos, doodles, or require an account?",
    answer:
      "No account or cloud sign-in is required. Custom doodles, badges, photo cutouts, saved designs, and your optional creator profile are stored locally on your device.",
  },
];
