import type { Metadata } from "next";
import { products, type Product } from "@/config/products";
import { siteConfig } from "@/config/site";

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — ${siteConfig.legalName}`,
} as const;

export function absoluteUrl(path: string) {
  if (path === "/") return `${siteConfig.url}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}/icon-512.png`,
    image: `${siteConfig.url}/og.png`,
    email: siteConfig.email,
    telephone: siteConfig.phoneE164,
    foundingDate: siteConfig.foundingDate,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: "CN",
    },
    identifier: {
      "@type": "PropertyValue",
      name: "统一社会信用代码",
      value: siteConfig.creditCode,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phoneE164,
        email: siteConfig.email,
        contactType: "customer support",
        availableLanguage: ["zh-CN"],
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    inLanguage: "zh-CN",
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function contactPageJsonLd(input: { title: string; description: string }) {
  const serviceId = `${siteConfig.url}/#professional-service`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${siteConfig.url}/contact/#webpage`,
        url: `${siteConfig.url}/contact/`,
        name: input.title,
        description: input.description,
        inLanguage: "zh-CN",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": serviceId },
        mainEntity: { "@id": serviceId },
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: siteConfig.legalName,
        alternateName: siteConfig.name,
        url: `${siteConfig.url}/`,
        image: `${siteConfig.url}/og.png`,
        logo: `${siteConfig.url}/icon-512.png`,
        telephone: siteConfig.phoneE164,
        email: siteConfig.email,
        description: siteConfig.description,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.region,
          addressCountry: "CN",
        },
        parentOrganization: { "@id": `${siteConfig.url}/#organization` },
        identifier: [
          {
            "@type": "PropertyValue",
            name: "统一社会信用代码",
            value: siteConfig.creditCode,
          },
          {
            "@type": "PropertyValue",
            name: "ICP备案号",
            value: siteConfig.icp,
          },
        ],
        areaServed: {
          "@type": "City",
          name: "南昌市",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "江西省",
          },
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.phoneE164,
          email: siteConfig.email,
          contactType: "customer support",
          availableLanguage: ["zh-CN"],
          areaServed: "CN",
        },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productCrumbs(product: { name: string; href: string }) {
  return [
    { name: "首页", path: "/" },
    { name: "产品方向", path: "/cases/" },
    { name: product.name, path: product.href },
  ] as const;
}

export function casesCrumbs() {
  return [
    { name: "首页", path: "/" },
    { name: "产品方向", path: "/cases/" },
  ] as const;
}

export function productServiceJsonLd(product: Pick<Product, "name" | "href" | "metaDescription" | "serviceType" | "audienceType">) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(product.href)}#service`,
    name: product.name,
    serviceType: product.serviceType,
    description: product.metaDescription,
    url: absoluteUrl(product.href),
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: {
      "@type": "City",
      name: "南昌市",
      containedInPlace: { "@type": "AdministrativeArea", name: "江西省" },
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType: product.audienceType,
    },
    inLanguage: "zh-CN",
  };
}

export function productDirectionListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${siteConfig.url}/cases/#directions`,
    name: "产品方向",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: absoluteUrl(product.href),
    })),
  };
}
