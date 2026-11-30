import type { ReactNode } from "react";
import { Card } from "./card";

export function EmptyState({
  title,
  description,
  action,
  titleAs = "h2",
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  titleAs?: "h1" | "h2";
}) {
  const Title = titleAs;
  return (
    <Card className="mx-auto max-w-lg text-center">
      <div aria-hidden className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-xl">
        ◇
      </div>
      <Title className="text-xl font-semibold">{title}</Title>
      {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </Card>
  );
}
