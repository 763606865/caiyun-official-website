import type { Metadata } from "next";
import { Check } from "lucide-react";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/site/marketing";
import { siteConfig } from "@/config/site";
import { CustomerRequirementForm } from "@/features/customer-requirements";
import { ToastProvider } from "@/components/ui/toast";
import { contactPageJsonLd, pageMetadata } from "@/lib/seo";

const title = "联系码上云 — 南昌软件外包咨询";
const description = "联系南昌的江西码上云信息技术有限公司。可预约沟通彩云 OA、在线教培、医疗、MES 或企业官网 CMS。电话 16601063460，邮箱 support@codingcloud.com.cn。";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/contact/",
});

const points = [
  "业务目标与当前痛点：要上线什么、卡在哪里",
  "现状资产：是否已有官网、后台或需要对接的系统",
  "时间预期：希望何时看到可演示版本",
  "方向与终端：OA、教培、医疗、MES、官网 CMS，以及 Web、小程序、Android、iOS、鸿蒙",
];

const registration = [
  ["公司名称", siteConfig.legalName],
  ["统一社会信用代码", siteConfig.creditCode],
  ["类型", siteConfig.companyType],
  ["法定代表人", siteConfig.legalRepresentative],
  ["注册资本", siteConfig.registeredCapital],
  ["成立日期", siteConfig.foundedLabel],
  ["登记机关", siteConfig.registeringAuthority],
] as const;

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageJsonLd({ title, description })} />
      <main id="main" className="flex-1">
        <PageHero
          eyebrow="联系"
          title="预约沟通，留下你的项目需求"
          lead="说明更接近哪条产品线，以及要做 Web、微信小程序、Android、iOS 还是鸿蒙。提交后，我们会在工作日尽快与你联系。"
        />
        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-10">
            <div>
              <h2 className="text-2xl font-semibold">联系方式</h2>
              <dl className="mt-4 grid gap-4 text-sm leading-7">
                <div>
                  <dt className="text-slate-500">公司名称</dt>
                  <dd className="font-medium text-slate-900">{siteConfig.legalName}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">地址</dt>
                  <dd className="text-slate-800">{siteConfig.address.full}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">电话</dt>
                  <dd><a className="font-medium text-primary" href={siteConfig.phoneHref}>{siteConfig.phone}</a></dd>
                </div>
                <div>
                  <dt className="text-slate-500">邮箱</dt>
                  <dd><a className="font-medium text-primary" href={siteConfig.emailHref}>{siteConfig.email}</a></dd>
                </div>
              </dl>
            </div>
            <div>
              <h2 className="text-xl font-semibold">登记信息</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">以下内容与营业执照一致。</p>
              <dl className="mt-4 grid gap-3 text-sm leading-6">
                {registration.map(([label, value]) => (
                  <div key={label} className="grid gap-1 sm:grid-cols-[9.5rem_1fr]">
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="text-slate-800">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="text-xl font-semibold">我们通常会确认这些事</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">不必准备完整技术方案。说清楚业务背景，就足够开启第一轮沟通。</p>
              <ul className="mt-6 grid gap-4">
                {points.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-700">
                    <Check className="mt-1 size-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <ToastProvider>
            <CustomerRequirementForm />
          </ToastProvider>
        </section>
      </main>
    </>
  );
}
