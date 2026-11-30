import type { Metadata } from "next";
import { CompanyProfile } from "@/components/company/company-profile";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "关于江西码上云信息技术有限公司 — 码上云",
  description: "江西码上云信息技术有限公司（码上云）于2026年09月01日登记成立，主要基地在江西南昌，提供企业软件定制、系统集成与私有化部署。页面中的15年指团队的软件开发积累。",
  path: "/about/",
});

export default function AboutPage() {
  return <CompanyProfile />;
}
