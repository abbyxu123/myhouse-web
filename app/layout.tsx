import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/content/config";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.origin),
  applicationName: "星光引力",
  title: {
    default: "Starlight Gravity | Creative Technology / 星光引力",
    template: "%s | 星光引力",
  },
  description:
    "A creative technology studio for product strategy, AI experiences, intelligent hardware and visual systems. 星光引力创意科技工作室。",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
    url: "/",
    siteName: "星光引力",
    title: "Starlight Gravity | Creative Technology / 星光引力",
    description:
      "Product strategy, AI experiences, intelligent hardware and visual systems.",
    images: [
      {
        url: "/media/brand/hero-poster.jpg",
        width: 1280,
        height: 720,
        alt: "Starlight Gravity creative technology world",
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
