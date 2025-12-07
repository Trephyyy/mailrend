import type { Metadata } from "next";
import Image from "next/image";
import { Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Sora({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MailRend – Liquid Email Studio",
  description: "Design, prototype, and ship Liquid-powered email templates in one dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const creatorImage =
    "https://media.licdn.com/dms/image/v2/D4D03AQFPW2q9YtOrRw/profile-displayphoto-crop_800_800/B4DZrKMD0XJEAI-/0/1764328752103?e=1766620800&v=beta&t=upJs1HK9zfYYelKp3L0cqlV7cFHjo6L4rLSQK3_MF2E";

  return (
    <html lang="en">
      <body
        className={`${sans.variable} ${heading.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <div className="fixed bottom-5 left-5 z-50 max-w-sm">
          <div className="flex items-center gap-4 rounded-3xl border border-white/15 bg-black/70 p-4 text-white shadow-[0_20px_60px_rgba(2,6,23,0.55)] backdrop-blur">
            <Image
              src={creatorImage}
              alt="Danail Mihov profile picture"
              width={64}
              height={64}
              className="h-14 w-14 rounded-2xl border border-white/20 object-cover"
              priority
            />
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.5em] text-white/60">
                Made by
              </p>
              <p className="text-sm font-semibold tracking-wide">DANAILMIHOV.COM</p>
              <a
                href="https://danailmihov.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-xs font-medium text-primary hover:underline"
              >
                Visit site →
              </a>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
