import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = {
  title: "页面不存在 — 码上云",
  description: "这个地址在码上云官网没有对应页面。可以返回首页，或从服务、产品方向和联系页继续浏览。",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[70vh] items-center px-6 py-16">
      <EmptyState
        titleAs="h1"
        title="页面不存在"
        description="你访问的页面可能已被移动、删除，或地址输入有误。"
        action={
          <Link
            href="/"
            className="inline-flex min-h-10 items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          >
            返回首页
          </Link>
        }
      />
    </main>
  );
}
