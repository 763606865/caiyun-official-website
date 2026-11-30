import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/marketing";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const title = "隐私政策 — 码上云";
const description =
  "江西码上云信息技术有限公司网站隐私政策，说明联系表单中的姓名、电话、公司和需求说明如何用于回复咨询。";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow="隐私政策"
        title="联系表单里的信息，只用于回复这次咨询"
        lead="本政策说明码上云官网如何处理你在联系页主动提交的信息。它只覆盖这个网站上能看到的做法。"
      />
      <article className="mx-auto max-w-3xl space-y-10 px-5 py-16 text-sm leading-7 text-slate-700 sm:px-8">
        <p className="text-slate-500">公布日期：2026年11月30日。本政策随本页内容更新。</p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-950">我们是谁</h2>
          <p>
            本网站由{siteConfig.legalName}运营，品牌名称为{siteConfig.name}。统一社会信用代码 {siteConfig.creditCode}。
            住所：{siteConfig.address.full}。登记机关：{siteConfig.registeringAuthority}。
          </p>
          <p>
            电话：<a className="text-primary" href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            。邮箱：<a className="text-primary" href={siteConfig.emailHref}>{siteConfig.email}</a>。
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-950">这个网站会收集什么</h2>
          <p>公开页面里，唯一会提交个人信息的位置是<Link className="text-primary" href="/contact/">联系页</Link>的需求表单。表单字段是：</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>姓名，选填，最多 100 个字符</li>
            <li>电话，必填，最多 255 个字符</li>
            <li>公司或团队名称，选填，最多 255 个字符</li>
            <li>感兴趣的方向，从页面给出的选项中选择</li>
            <li>需求说明，选填；填写时至少 10 个字符、最多 10000 个字符</li>
            <li>是否已阅读本政策。未勾选时，表单不会提交</li>
          </ul>
          <p>提交时，所选方向会和需求说明一起发到本公司的业务接口。这些页面不提供注册或登录。</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-950">用来做什么</h2>
          <p>
            这些内容用于工作人员就你描述的项目与你联系，并判断是否适合进一步沟通。本网站代码没有把表单交给广告或第三方统计服务。
            请不要在需求说明里填写身份证号、银行账户、病历或其他与项目联系无关的敏感信息。
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-950">提交之后保存在哪里</h2>
          <p>
            表单由浏览器发到本网站的业务接口，进入{siteConfig.legalName}的业务系统，供回复咨询使用。
            网站代码没有设置自动删除期限，也没有在这些页面接入统计或广告脚本。
          </p>
          <p>
            如果你希望更正或删除已经提交的内容，请用上面的电话或邮箱联系我们，并说明当时填写的联系方式。
            不使用表单也可以，直接打电话或发邮件即可。
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-950">本政策没有写的内容</h2>
          <p>
            代码里看不到的做法，本政策不作承诺。这里没有列认证、固定保存年限，也没有描述业务系统之外的委托处理。
            页面更新后，继续提交表单表示你阅读的是当时这一页。
          </p>
        </section>
      </article>
    </main>
  );
}
