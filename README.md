# Stick0ne Official Website

Official website for **Stick0ne** (`com.stick0ne.app.stick0ne`), a minimalist Android floating sticker overlay app distributed via direct APK download.

## Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **lucide-react**
- Vercel-compatible out of the box

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables

Configure these in `.env.local` (for local development) or in **Vercel Project Settings -> Environment Variables**:

- `NEXT_PUBLIC_APK_DOWNLOAD_URL` — Direct HTTPS URL to your hosted release-signed `app-release.apk` (for example, GitHub Releases, Cloudflare R2, S3, or Vercel Blob).
- `NEXT_PUBLIC_SUPPORT_EMAIL` — Your real support email address.
- `NEXT_PUBLIC_APP_VERSION` — Optional version override (defaults to `1.0.0`).
- `NEXT_PUBLIC_APK_SIZE` — Optional APK file size override (defaults to `49.7 MB`).

> **Security Note:** Never commit `.apk` binaries, `key.properties`, `.jks`, or `.keystore` files to GitHub. `.gitignore` is configured to exclude them.
