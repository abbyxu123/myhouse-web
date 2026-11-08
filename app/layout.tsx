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
    default: "星光引力 | 创意视觉与 AI 软硬件产品",
    template: "%s | 星光引力",
  },
  description:
    "把创意视觉、AI 软件体验与智能硬件整合为一套从产品定义到对外表达的能力。",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "/",
    siteName: "星光引力",
    title: "星光引力 | 创意视觉与 AI 软硬件产品",
    description:
      "把创意视觉、AI 软件体验与智能硬件整合为一套从产品定义到对外表达的能力。",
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
