import Link from "next/link";
import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "./brand-logo";

const navigation = [
  { label: "服务", href: "/services" },
  { label: "产品方向", href: "/cases" },
  { label: "关于", href: "/about" },
  { label: "联系", href: "/contact" },
  { label: "隐私政策", href: "/privacy" },
];

export function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="码上云首页">
            <BrandLogo inverted />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            {siteConfig.legalName}。软件外包与多端交付：Web、微信小程序、Android、iOS、鸿蒙。产品覆盖 OA、教培、医疗、MES 与官网 CMS。
          </p>
          <address className="mt-4 max-w-sm text-balance text-sm not-italic leading-7 text-slate-300">
            {siteConfig.address.full}
          </address>
          <p className="mt-4 text-sm leading-7">
            <a className="hover:text-white" href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            <span className="mx-2 text-slate-600">/</span>
            <a className="hover:text-white" href={siteConfig.emailHref}>{siteConfig.email}</a>
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">导航</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}><Link href={item.href} className="hover:text-white">{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">产品</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {products.map((product) => (
              <li key={product.slug}><Link href={product.href} className="hover:text-white">{product.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:justify-between sm:px-8">
          <span>© {siteConfig.legalName}</span>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            {siteConfig.icp}
          </a>
          <span>{siteConfig.domain}</span>
        </div>
      </div>
    </footer>
  );
}
