import type { ReactNode } from "react";
import type { Product } from "@/config/products";

function Shell({
  label,
  nav,
  children,
}: {
  label: string;
  nav: { label: string; active?: boolean; tone: string }[];
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-28px_rgba(15,23,42,0.45)]">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5 sm:px-4">
        <span className="size-2 rounded-full bg-rose-300" />
        <span className="size-2 rounded-full bg-amber-300" />
        <span className="size-2 rounded-full bg-emerald-300" />
        <span className="ml-1 truncate font-mono text-[11px] tracking-wide text-slate-400">{label}</span>
        <span className="ml-auto shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-slate-500 ring-1 ring-slate-200">
          示意
        </span>
      </div>
      <div className="sm:grid sm:grid-cols-[132px_1fr]">
        <div className="flex gap-1 overflow-x-auto border-b border-slate-100 px-3 py-2 sm:flex-col sm:border-b-0 sm:border-r sm:px-2 sm:py-3">
          {nav.map((item) => (
            <div
              key={item.label}
              className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium sm:px-3 sm:py-2 ${item.active ? item.tone : "text-slate-500"}`}
            >
              {item.label}
            </div>
          ))}
        </div>
        <div className="min-w-0 p-3 sm:p-4">{children}</div>
      </div>
    </div>
  );
}

function Pill({ children, tone }: { children: ReactNode; tone: string }) {
  return <span className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium ${tone}`}>{children}</span>;
}

function OaIllustration() {
  const rows = [
    ["请假申请", "部门负责人审批", "进行中", "bg-blue-50 text-blue-700"],
    ["费用报销", "财务复核", "待处理", "bg-amber-50 text-amber-800"],
    ["用印申请", "退回补充说明", "已退回", "bg-slate-100 text-slate-600"],
  ] as const;
  return (
    <Shell
      label="彩云 OA · 界面示意"
      nav={[
        { label: "待办", active: true, tone: "bg-blue-50 text-blue-700" },
        { label: "已办", tone: "" },
        { label: "发起", tone: "" },
        { label: "权限", tone: "" },
      ]}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-slate-950">待我处理</p>
        <p className="text-[11px] text-slate-400">示例单据</p>
      </div>
      <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
        {rows.map(([title, step, status, tone]) => (
          <li key={title} className="flex items-center justify-between gap-3 px-3 py-2.5">
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-slate-900">{title}</span>
              <span className="block truncate text-[11px] text-slate-500">{step}</span>
            </span>
            <Pill tone={tone}>{status}</Pill>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-500">
        {["提交", "负责人审批", "财务复核", "归档"].map((step, index) => (
          <span key={step} className="inline-flex items-center gap-1.5">
            <span className={index === 1 ? "rounded bg-blue-600 px-1.5 py-0.5 font-medium text-white" : "rounded bg-slate-100 px-1.5 py-0.5"}>{step}</span>
            {index < 3 ? <span aria-hidden>→</span> : null}
          </span>
        ))}
      </div>
    </Shell>
  );
}

function EduIllustration() {
  const rows = [
    ["09:00", "高中数学", "直播", "进入课堂", "bg-cyan-50 text-cyan-800"],
    ["14:00", "英语口语", "已结束", "回看", "bg-slate-100 text-slate-600"],
    ["19:30", "物理", "未开始", "课表", "bg-white text-slate-500 ring-1 ring-slate-200"],
  ] as const;
  return (
    <Shell
      label="在线教培 · 界面示意"
      nav={[
        { label: "今日课表", active: true, tone: "bg-cyan-50 text-cyan-800" },
        { label: "直播", tone: "" },
        { label: "回看", tone: "" },
        { label: "学员", tone: "" },
      ]}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-slate-950">今日课表</p>
        <p className="text-[11px] text-slate-400">示例班次</p>
      </div>
      <ul className="mt-3 grid gap-2">
        {rows.map(([time, title, state, action, tone]) => (
          <li key={time} className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5">
            <span className="w-12 shrink-0 font-mono text-xs text-slate-500">{time}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-slate-900">{title}</span>
              <span className="block text-[11px] text-slate-500">{state}</span>
            </span>
            <Pill tone={tone}>{action}</Pill>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] leading-5 text-slate-400">调课后，学员小程序看到同一份安排。</p>
    </Shell>
  );
}

function MedicalIllustration() {
  const rows = [
    ["内科", "上午", "待就诊", "bg-violet-50 text-violet-700"],
    ["口腔", "下午", "已预约", "bg-slate-100 text-slate-600"],
    ["体检套餐", "周六", "待确认", "bg-amber-50 text-amber-800"],
  ] as const;
  return (
    <Shell
      label="彩云医疗 · 界面示意"
      nav={[
        { label: "预约", active: true, tone: "bg-violet-50 text-violet-700" },
        { label: "就诊", tone: "" },
        { label: "体检", tone: "" },
        { label: "HIS", tone: "" },
      ]}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-slate-950">预约安排</p>
        <p className="text-[11px] text-slate-400">示例号源</p>
      </div>
      <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
        {rows.map(([dept, slot, status, tone]) => (
          <li key={dept} className="flex items-center justify-between gap-3 px-3 py-2.5">
            <span className="min-w-0">
              <span className="block text-sm font-medium text-slate-900">{dept}</span>
              <span className="block text-[11px] text-slate-500">{slot}</span>
            </span>
            <Pill tone={tone}>{status}</Pill>
          </li>
        ))}
      </ul>
      <div className="mt-3 rounded-xl border border-dashed border-violet-200 bg-violet-50/60 px-3 py-2 text-[11px] leading-5 text-violet-900">
        对接范围以医院现有接口为准 · 患者入口 Web / 小程序
      </div>
    </Shell>
  );
}

function MesIllustration() {
  const steps = [
    { name: "备料", state: "已完成" },
    { name: "加工", state: "进行中" },
    { name: "检验", state: "未开始" },
    { name: "完工", state: "未开始" },
  ];
  return (
    <Shell
      label="MES · 界面示意"
      nav={[
        { label: "工单", active: true, tone: "bg-amber-50 text-amber-800" },
        { label: "工序", tone: "" },
        { label: "现场", tone: "" },
        { label: "进度", tone: "" },
      ]}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-slate-950">工单 · 示例</p>
        <Pill tone="bg-amber-50 text-amber-800">加工中</Pill>
      </div>
      <ol className="mt-3 grid grid-cols-4 gap-1.5">
        {steps.map((step, index) => (
          <li key={step.name} className={`rounded-lg px-1.5 py-2 text-center ${index === 1 ? "bg-amber-500 text-white" : "bg-slate-50 text-slate-600"}`}>
            <span className="block text-[10px] opacity-70">0{index + 1}</span>
            <span className="mt-0.5 block text-xs font-semibold">{step.name}</span>
            <span className="mt-0.5 block text-[10px]">{step.state}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[11px] leading-5 text-slate-400">车间回报后，办公室看到同一状态。仓储和财务不在这张示意里。</p>
    </Shell>
  );
}

function CmsIllustration() {
  return (
    <Shell
      label="官网 CMS · 界面示意"
      nav={[
        { label: "栏目", active: true, tone: "bg-slate-900 text-white" },
        { label: "草稿", tone: "" },
        { label: "已发布", tone: "" },
        { label: "页面", tone: "" },
      ]}
    >
      <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
        <ul className="rounded-xl border border-slate-200 p-2 text-xs text-slate-600">
          <li className="rounded-md px-2 py-1.5">首页</li>
          <li className="rounded-md px-2 py-1.5">关于</li>
          <li className="rounded-md bg-slate-100 px-2 py-1.5 font-medium text-slate-900">新闻</li>
          <li className="px-2 py-1.5 pl-4 text-slate-400">动态 · 草稿</li>
        </ul>
        <div className="rounded-xl border border-slate-200 p-3">
          <p className="text-[11px] text-slate-400">草稿 · 未发布</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">公司动态</p>
          <div className="mt-2 h-2 w-4/5 rounded bg-slate-100" />
          <div className="mt-1.5 h-2 w-3/5 rounded bg-slate-100" />
          <div className="mt-3 flex gap-2">
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">保存草稿</span>
            <span className="rounded-md bg-slate-950 px-2 py-1 text-[11px] font-medium text-white">发布</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-5 text-slate-400">业务人员在已定栏目里更新。未发布的草稿不会出现在官网。</p>
    </Shell>
  );
}

export function ProductIllustration({ slug }: { slug: Product["slug"] }) {
  switch (slug) {
    case "oa":
      return <OaIllustration />;
    case "edu":
      return <EduIllustration />;
    case "medical":
      return <MedicalIllustration />;
    case "mes":
      return <MesIllustration />;
    case "cms":
      return <CmsIllustration />;
    default: {
      const unreachable: never = slug;
      return unreachable;
    }
  }
}
