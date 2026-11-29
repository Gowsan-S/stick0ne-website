export interface AppScreenshot {
  id: string;
  tabLabel: string;
  group: "Discover" | "Canvas" | "Create" | "Engine";
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
}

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

export const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    id: "explore",
    tabLabel: "Explore",
    group: "Discover",
    title: "Explore 48 Built-In Stickers",
    subtitle:
      "Search by title, tag, or emoji and filter across 8 curated collections plus your personal My Stickers library.",
    imageSrc: "/screenshots/explore.png",
    imageAlt:
      "Stick0ne Explore Stickers screen showing search bar, category pills, and sticker grid",
    highlights: [
      "Real-time search across titles, categories, tags, and badge text",
      "8 built-in packs: Minimal, Kawaii, Aesthetic, Retro, Cyberpunk, Nature, Typography, Emoji",
      "Tap any sticker to send it straight to the full-screen placement canvas",
    ],
  },
  {
    id: "canvas",
    tabLabel: "Canvas",
    group: "Canvas",
    title: "Precision Placement & Transparency",
    subtitle:
      "Arrange stickers on a 1:1 full-screen canvas with two-finger pinch and twist gestures and live opacity control.",
    imageSrc: "/screenshots/canvas.png",
    imageAlt:
      "Stick0ne Canvas customizer showing selected Mono Star sticker, scale badge, transparency slider, and Stick to Screen button",
    highlights: [
      "1-finger drag + 2-finger pinch-to-scale (20% to 400%) & rotation",
      "Live scale and degree readout plus fine-tuned 5%–100% transparency slider",
      "HUD controls automatically fade while gesturing so placement stays clear",
    ],
  },
  {
    id: "stick-modal",
    tabLabel: "Display Engine",
    group: "Engine",
    title: "Stick to Screen Display Engine",
    subtitle:
      "Preview stickers floating above a simulated launcher and apply them directly onto your Android display.",
    imageSrc: "/screenshots/stick-modal.png",
    imageAlt:
      "Stick0ne Stick to Screen preview modal showing live status badge, simulated home screen, and overlay benefits",
    highlights: [
      "Touch Pass-Through: taps go straight to apps and icons underneath",
      "Fixed in Place: stickers cannot move outside Stick0ne",
      "Zero Wallpaper Disruption: your home and lock wallpapers stay intact",
    ],
  },
  {
    id: "active-overlay",
    tabLabel: "Live Overlay",
    group: "Engine",
    title: "Live Screen Overlay Updates",
    subtitle:
      "Reopen Stick0ne anytime to tweak active stickers, adjust opacity, add more layers, or update the live screen overlay.",
    imageSrc: "/screenshots/active-overlay.png",
    imageAlt:
      "Stick0ne active canvas screen showing live Stick update button while overlay is running",
    highlights: [
      "Native Android WindowManager overlay (TYPE_APPLICATION_OVERLAY)",
      "Edge-to-edge cutout support and automatic hide in landscape mode",
      "Persistent foreground service restores stickers after reboot",
    ],
  },
  {
    id: "create-doodle",
    tabLabel: "Doodle",
    group: "Create",
    title: "Monochrome Doodle Studio",
    subtitle:
      "Draw custom transparent stickers with a 5-shade monochrome palette, adjustable brush size, undo, and eraser.",
    imageSrc: "/screenshots/create-doodle.png",
    imageAlt:
      "Stick0ne Create Sticker Doodle tab showing drawing canvas, brush swatches, and 6pt stroke slider",
    highlights: [
      "5 curated monochrome swatches from pure white to deep charcoal",
      "Adjustable stroke width from 2pt to 22pt with undo, eraser, and clear",
      "Exports crisp high-resolution transparent PNG stickers",
    ],
  },
  {
    id: "create-badge",
    tabLabel: "Text Badge",
    group: "Create",
    title: "Custom Typography Badges",
    subtitle:
      "Create sharp monochrome word badges in your exact casing with three contrast frame styles.",
    imageSrc: "/screenshots/create-badge.png",
    imageAlt:
      "Stick0ne Create Sticker Badge tab showing Stick0ne preview and No Inset, Dark Inset, and Light Inset options",
    highlights: [
      "Live preview preserves uppercase and lowercase lettering exactly",
      "Switch between No Inset, Dark Inset, and Light Inset styles",
      "One tap on Save & Stick places the badge straight onto your canvas",
    ],
  },
  {
    id: "create-photo",
    tabLabel: "Photo Cutout",
    group: "Create",
    title: "Photo Import & Custom Cutouts",
    subtitle:
      "Import from Photos or Camera and cut out clean transparent stickers using freehand lasso or geometric shapes.",
    imageSrc: "/screenshots/create-photo.png",
    imageAlt:
      "Stick0ne Create Sticker Photo tab showing Photos and Camera import buttons",
    highlights: [
      "Import images directly from Android Photos or Camera",
      "Built-in Photo Cutter with Lasso Cut, Circle, Rounded, and Crop modes",
      "Generates clean transparent PNG cutouts ready for your screen",
    ],
  },
  {
    id: "loading-overlay",
    tabLabel: "Stick Transition",
    group: "Engine",
    title: "Signature Stick0ne Transition",
    subtitle:
      "Minimalist OLED monochrome loading screen featuring the spinning slashed-0 mark as your overlay applies.",
    imageSrc: "/screenshots/loading-overlay.png",
    imageAlt:
      "Stick0ne loading screen showing the STICK0NE logo with spinning zero and Sticking to screen message",
    highlights: [
      "Revolving geometric slashed-0 brand mark on deep OLED black",
      "Optional local creator profile auto-saves custom creations to My Stickers",
      "Clean, distraction-free experience with zero ads or cloud accounts",
    ],
  },
];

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
