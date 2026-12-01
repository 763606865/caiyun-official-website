"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { products } from "@/config/products";
import { BrandLogo } from "./brand-logo";

const navigation = [
  { label: "首页", href: "/" },
  { label: "服务", href: "/services" },
  { label: "产品方向", href: "/cases" },
  { label: "公司简介", href: "/about" },
];

function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export function SiteHeader() {
  const pathname = normalize(usePathname());
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productCurrent = pathname.startsWith("/products");
  const closeMenus = () => {
    setOpen(false);
    setProductsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="码上云首页" onClick={closeMenus}>
          <BrandLogo priority />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navigation.map((item) => {
            const current = normalize(item.href) === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={closeMenus}
                className={`rounded-lg px-3.5 py-2 text-[15px] font-medium ${current ? "bg-blue-50 text-primary" : "text-slate-800 hover:bg-slate-50"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="relative">
            <button
              type="button"
              className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-[15px] font-medium ${productCurrent ? "bg-blue-50 text-primary" : "text-slate-800 hover:bg-slate-50"}`}
              aria-expanded={productsOpen}
              aria-controls="product-menu"
              onClick={() => setProductsOpen((value) => !value)}
            >
              产品
              <ChevronDown className="size-4" aria-hidden />
            </button>
            {productsOpen ? (
              <div id="product-menu" className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    href={product.href}
                    aria-current={normalize(product.href) === pathname ? "page" : undefined}
                    onClick={closeMenus}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                  >
                    {product.name}
                  </Link>
                ))}
                <Link href="/cases" onClick={closeMenus} className="mt-1 block border-t border-slate-100 px-3 py-2 text-sm font-medium text-primary">
                  全部产品方向
                </Link>
              </div>
            ) : null}
          </div>
          <Link href="/contact" onClick={closeMenus} className="ml-2 rounded-lg border border-slate-200 px-4 py-2 text-[15px] font-semibold text-slate-900 hover:border-blue-200 hover:bg-blue-50">
            预约沟通
          </Link>
        </nav>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-slate-200 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="nav-mobile"
          aria-label={open ? "关闭菜单" : "打开菜单"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav id="nav-mobile" className="border-t border-slate-200 bg-white px-5 py-3 lg:hidden" aria-label="移动导航">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenus} className="block border-b border-slate-100 py-3 text-[15px] font-medium">
              {item.label}
            </Link>
          ))}
          <p className="pt-3 text-xs font-semibold text-slate-500">产品</p>
          {products.map((product) => (
            <Link key={product.slug} href={product.href} onClick={closeMenus} className="block border-b border-slate-100 py-3 text-[15px] font-medium">
              {product.name}
            </Link>
          ))}
          <Link href="/contact" onClick={closeMenus} className="mt-4 block rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-white">
            预约沟通
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
