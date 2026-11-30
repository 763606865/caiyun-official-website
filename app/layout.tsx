import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import "./globals.css";

const title = "码上云 — 面向中小企业的软件外包与数字化交付";

// 头条搜索站长平台「自动收录 / js提交」。内容须与控制台片段一致。
const toutiaoPushScript = `(function(){
var el = document.createElement("script");
el.src = "https://lf1-cdn-tos.bytegoofy.com/goofy/ttzz/push.js?25edfaa9d6d5e8277717cf43fec7090e57d7158146b36f51a1d3c560b18cfae031a338bfe8517054addc861a521fc04670aa30cdf5a37e663d5331479b5a12d275476d6d0d2e368be4dbc26e37139219";
el.id = "ttzz";
var s = document.getElementsByTagName("script")[0];
s.parentNode.insertBefore(el, s);
})(window)`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: "%s",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName, url: `${siteConfig.url}/` }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  other: {
    "baidu-site-verification": "codeva-54XBSuPtkY",
    "360-site-verification": "1cb8d33aa4c462ec86b19e4e108a38d2",
    "shenma-site-verification": "98d0562a379ca056084e3017d9835d77_1796029217",
    "sogou_site_verification": "3vJamQDcxQ",
    "bytedance-verification-code": "okSM35R+sdkWJNFcwWJ+",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: toutiaoPushScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white">
          跳到主要内容
        </a>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
