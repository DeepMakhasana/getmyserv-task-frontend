"use client";

import type { ReactNode } from "react";
import { ArrowRight, MapPin, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import type { RequestItem } from "@/lib/api";
import { date, money } from "./utils";

export function Choice({
  icon,
  title,
  text,
  action,
  onClick,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  action: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group rounded-2xl border border-[#e0eae1] bg-white p-7 text-left shadow-[0_8px_30px_rgba(35,70,40,0.04)] transition hover:-translate-y-1 hover:border-[#9dccac] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-8"
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-[#eaf6ec] text-[#197b4b]">
        {icon}
      </span>
      <h2 className="mt-6 font-heading text-2xl font-bold">{title}</h2>
      <p className="mt-3 min-h-12 text-sm leading-6 text-[#69796e]">{text}</p>
      <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#197b4b]">
        {action}{" "}
        <ArrowRight className="size-4 transition group-hover:translate-x-1" />
      </span>
    </button>
  );
}
export function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
export function Aside({ title, text }: { title: string; text: string }) {
  return (
    <aside className="h-fit rounded-2xl border border-[#dcebdd] bg-[#eef7ef] p-6">
      <Sparkles className="size-5 text-[#197b4b]" />
      <h2 className="mt-4 font-heading font-bold">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-[#657669]">{text}</p>
    </aside>
  );
}
export function Loading() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading requirements...</span>
      <div aria-hidden="true" className="grid gap-4 md:grid-cols-2">
        {[0, 1].map((item) => <div key={item} className="space-y-4 rounded-xl border border-[#e1eae2] bg-white p-6"><Skeleton className="h-6 w-28 rounded-full" /><Skeleton className="h-6 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-9 w-full" /></div>)}
      </div>
    </div>
  );
}
export function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-dashed bg-white p-10 text-center">
      <h3 className="font-heading font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
export function RequestCard({
  item,
  onOpen,
}: {
  item: RequestItem;
  onOpen: () => void;
}) {
  return (
    <Card className="border-[#e1eae2] shadow-sm transition hover:border-[#a5cfaf]">
      <CardContent className="flex h-full flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="tag">{item.category.name}</span>
          <span className="text-xs text-muted-foreground">
            {date(item.createdAt)}
          </span>
        </div>
        <h3 className="mt-4 font-heading text-lg font-bold">{item.title}</h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-[#68786d]">
          {item.summary}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t pt-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="size-4" />
            {item.city}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare className="size-4" />
            {item.quoteCount} {item.quoteCount === 1 ? "quote" : "quotes"}
          </span>
          <strong className="ml-auto text-[#197b4b]">
            {money(item.budget)}
          </strong>
        </div>
        <Button variant="outline" className="mt-4 w-full" onClick={onOpen}>
          View details <ArrowRight />
        </Button>
      </CardContent>
    </Card>
  );
}
