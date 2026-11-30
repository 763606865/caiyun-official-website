import Link from "next/link";
import { products, type Product } from "@/config/products";
import { CaseVisual, CtaBand, PageHero, TagList } from "./marketing";

export function ProductPage({ product }: { product: Product }) {
  const others = products.filter((item) => item.slug !== product.slug);

  return (
    <main id="main" className="flex-1">
      <PageHero eyebrow="产品" title={product.name} lead={product.summary} />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h2 className="text-2xl font-semibold">这套系统做什么</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">{product.body}</p>
          <div className="mt-5">
            <TagList tags={[...product.tags]} />
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-500">
            这里只复述官网已经写明的产品方向，不列出客户名称或成果数字。
          </p>
          <Link href={`/cases/#${product.caseId}`} className="mt-6 inline-flex text-sm font-semibold text-primary">
            在案例页查看这一方向
          </Link>
        </div>
        <CaseVisual tone={product.tone} label={product.kicker} title={product.visualTitle} featured />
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
        text="说明业务目标、使用对象、现有系统，以及要落在 Web、微信小程序、Android、iOS 还是鸿蒙。"
      />
    </main>
  );
}
