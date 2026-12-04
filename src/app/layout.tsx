import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import { site } from "@/content/site";
import { InlineScript } from "@/components/InlineScript";
import { SEEN_SCRIPT } from "@/lib/seen";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · mendalto",
  },
  description: site.description,
  applicationName: "mendalto",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "mendalto",
    title: site.title,
    description: site.description,
    url: "/",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#15203B",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sora.variable} suppressHydrationWarning>
      <head>
        {/* Returning visitors who already scrolled the story get the finished site (src/lib/seen.ts). */}
        <InlineScript html={SEEN_SCRIPT} />
        {/* Content first: without JS, every revealed element shows in its end state. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}[data-draw]{stroke-dasharray:none!important;stroke-dashoffset:0!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full">
        <a
          href="#main"
          className="t-small fixed left-4 top-4 z-[200] -translate-y-24 rounded-[12px] bg-sunrise px-4 py-3 font-semibold text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
