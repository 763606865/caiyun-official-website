import type { Metadata } from "next";
import Link from "next/link";
import { CaseVisual, CtaBand, TagList } from "@/components/site/marketing";
import { products } from "@/config/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "产品案例 — 码上云 OA、教培、医疗、MES 与官网 CMS",
  description: "码上云正在交付的产品方向：彩云 OA 系统、彩云在线教培系统、彩云医疗系统、MES 系统与企业官网 CMS。不展示未经确认的客户名称和成果数字。",
  path: "/cases/",
});

export default function CasesPage() {
  const [featured, ...rest] = products;
  if (!featured) return null;

  return (
    <main id="main" className="flex-1">
      <section className="border-b border-slate-200 bg-[radial-gradient(ellipse_at_0%_0%,rgba(34,211,238,0.2),transparent_42%),radial-gradient(ellipse_at_100%_0%,rgba(124,58,237,0.14),transparent_40%),linear-gradient(180deg,#eef4ff,#f8fafc)]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="text-sm font-semibold text-primary">产品案例</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">五个正在交付的产品，覆盖办公、教学、医疗与制造</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">下面是码上云手头的项目。只说明系统做什么、落在哪些端，不写未经确认的客户名称和成果数字。</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <article id={featured.caseId} className="grid overflow-hidden rounded-xl border border-slate-200 lg:grid-cols-2">
          <CaseVisual tone={featured.tone} label={featured.kicker} title={featured.visualTitle} featured />
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">
              <Link href={featured.href} className="hover:text-primary">{featured.name}</Link>
            </h2>
            <p className="text-sm leading-7 text-slate-600">{featured.body}</p>
            <TagList tags={[...featured.tags]} />
          </div>
        </article>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.map((product) => (
            <article key={product.slug} id={product.caseId} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <CaseVisual tone={product.tone} label={product.indexLabel} title={product.visualTitle} />
              <div className="space-y-3 p-5">
                <h2 className="text-lg font-semibold">
                  <Link href={product.href} className="hover:text-primary">{product.name}</Link>
                </h2>
                <p className="text-sm leading-7 text-slate-600">{product.body}</p>
                <TagList tags={[...product.tags]} />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-7 text-slate-500">以上五个都是码上云的产品项目。前端可按场景组合 Web、微信小程序、Android、iOS 和鸿蒙。若某个项目已有可公开的客户资料，可以再替换成具名案例。</p>
      </section>
      <CtaBand title="想基于其中一套继续做，或做一个相近的系统？" text="说明更接近 OA、教培、医疗、MES 还是官网 CMS，以及要落在哪些端上。" />
    </main>
  );
}
