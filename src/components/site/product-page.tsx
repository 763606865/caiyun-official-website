import Link from "next/link";
import { products, type Product } from "@/config/products";
import { breadcrumbJsonLd, productCrumbs, productServiceJsonLd } from "@/lib/seo";
import { JsonLd } from "./json-ld";
import { ProductIllustration } from "./product-illustration";
import { CtaBand, PageHero, TagList } from "./marketing";

const toneBorder = {
  blue: "border-t-blue-600",
  cyan: "border-t-cyan-500",
  violet: "border-t-violet-600",
  amber: "border-t-amber-500",
  ink: "border-t-slate-900",
} as const;

export function ProductPage({ product }: { product: Product }) {
  const others = products.filter((item) => item.slug !== product.slug);
  const crumbs = productCrumbs(product);

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), productServiceJsonLd(product)]} />
      <main id="main" className="flex-1">
        <PageHero
          eyebrow={product.kicker}
          title={product.name}
          lead={product.summary}
          breadcrumb={crumbs.map((item) => ({ label: item.name, href: item.path }))}
        />

        <section className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{product.introHeading}</h2>
            {product.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-sm leading-7 text-slate-600">{paragraph}</p>
            ))}
            <div className="mt-6">
              <TagList tags={[...product.tags]} />
            </div>
            <Link href={`/cases/#${product.caseId}`} className="mt-6 inline-flex text-sm font-semibold text-primary">
              在产品方向页查看这一条
            </Link>
          </div>
          <figure>
            <div aria-hidden="true">
              <ProductIllustration slug={product.slug} />
            </div>
            <figcaption className="mt-3 text-xs leading-5 text-slate-500">
              产品界面示意，不是客户系统截图或案例照片。具体界面按项目需求确定。
            </figcaption>
          </figure>
        </section>

        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <p className="text-sm font-semibold text-primary">适用场景</p>
            <h2 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">{product.scenarioHeading}</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {product.scenarios.map((item, index) => (
                <li key={item.title} className={`rounded-xl border border-slate-200 border-t-4 bg-white p-5 ${toneBorder[product.tone]}`}>
                  <span className="font-mono text-xs font-semibold text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-base font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <p className="text-sm font-semibold text-primary">主要模块</p>
          <h2 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">{product.moduleHeading}</h2>
          <ul className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {product.modules.map((item) => (
              <li key={item.title} className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <h3 className="font-semibold text-slate-950">{item.title}</h3>
                <p className="text-sm leading-7 text-slate-600">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <p className="text-sm font-semibold text-primary">交付方式</p>
            <h2 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">{product.deliveryHeading}</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {product.delivery.map((item, index) => (
                <li key={item.title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <span className="font-mono text-xs font-semibold text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold text-primary">适合谁</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{product.audienceHeading}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{product.audience}</p>
            </div>
            <ul className="grid content-start gap-3">
              {product.fit.map((item) => (
                <li key={item} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <h2 className="text-2xl font-semibold">其他产品方向</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link href={item.href} className="block rounded-xl border border-slate-200 bg-white px-4 py-4 hover:border-primary">
                    <span className="font-semibold">{item.name}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">{item.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBand
          title="想基于这个方向继续做，或做一个相近的系统？"
          text="说明业务目标、使用对象和现有系统，以及要落在 Web、微信小程序、Android、iOS 还是鸿蒙。"
        />
      </main>
    </>
  );
}
