import type { MetadataRoute } from "next";
import { products } from "@/config/products";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const updated = new Date("2026-11-30T00:00:00.000Z");

const pages: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/services/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cases/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about/", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact/", priority: 0.8, changeFrequency: "yearly" },
  { path: "/privacy/", priority: 0.3, changeFrequency: "yearly" },
  ...products.map((product) => ({
    path: product.href,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: updated,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
