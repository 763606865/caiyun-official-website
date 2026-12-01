import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/json-ld";
import { CtaBand, PageHero, TagList } from "@/components/site/marketing";
import { ProductIllustration } from "@/components/site/product-illustration";
import { products } from "@/config/products";
import { breadcrumbJsonLd, casesCrumbs, pageMetadata, productDirectionListJsonLd } from "@/lib/seo";

const title = "产品方向 — 码上云 OA、教培、医疗、MES 与官网 CMS";
const description =
  "码上云的五条产品方向：彩云 OA、在线教培、医疗、MES 与企业官网 CMS。介绍适用场景和主要模块，不列出客户名称或成果数字。";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/cases/",
});

export default function CasesPage() {
  const crumbs = casesCrumbs();

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), productDirectionListJsonLd()]} />
      <main id="main" className="flex-1">
        <PageHero
          eyebrow="产品方向"
          title="产品方向：办公、教学、医疗、制造与官网内容"
          lead="这里介绍码上云可以交付的五条系统方向。每条方向写明它解决什么问题、包含哪些模块、适合哪类团队。页面不列出客户名称，也不写未经核实的成果数字。"
          breadcrumb={crumbs.map((item) => ({ label: item.name, href: item.path }))}
        />
        <section className="mx-auto max-w-6xl space-y-6 px-5 py-16 sm:px-8">
          {products.map((product, index) => (
            <article key={product.slug} id={product.caseId} className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="grid lg:grid-cols-2">
                <div className={`bg-slate-50 p-4 sm:p-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div aria-hidden="true">
                    <ProductIllustration slug={product.slug} />
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-500">界面示意，不是客户系统截图。</p>
                </div>
                <div className="flex flex-col gap-4 p-6 sm:p-8">
                  <p className="text-sm font-semibold text-primary">{product.kicker}</p>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    <Link href={product.href} className="hover:text-primary">{product.name}</Link>
                  </h2>
                  <p className="text-sm leading-7 text-slate-600">{product.directionBlurb}</p>
                  <TagList tags={[...product.tags]} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950">适用场景</h3>
                      <ul className="mt-2 grid gap-1.5 text-sm leading-6 text-slate-600">
                        {product.scenarios.map((item) => (
                          <li key={item.title}>{item.title}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950">主要模块</h3>
                      <ul className="mt-2 grid gap-1.5 text-sm leading-6 text-slate-600">
                        {product.modules.map((item) => (
                          <li key={item.title}>{item.title}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <Link href={product.href} className="mt-auto inline-flex text-sm font-semibold text-primary">
                    查看{product.name}
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <p className="max-w-3xl text-sm leading-7 text-slate-500">
            以上五条都是产品方向。界面为产品示意，不是客户现场照片。前端可按场景组合 Web、微信小程序、Android、iOS 和鸿蒙。页面不列出客户名称，也不写未经核实的成果数字。
          </p>
        </section>
        <CtaBand
          title="想沿其中一条方向做，或做一个相近的系统？"
          text="说明更接近 OA、教培、医疗、MES 还是官网 CMS，以及要落在哪些端上。"
        />
      </main>
    </>
  );
}
