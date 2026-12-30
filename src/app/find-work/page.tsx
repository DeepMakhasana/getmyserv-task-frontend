import type { Metadata } from "next";
import { Suspense } from "react";
import { Marketplace } from "@/components/marketplace";
import { HomeSkeleton } from "@/components/marketplace/home-skeleton";

export const metadata: Metadata = {
  title: "Find Work | GetMyServ",
};

type SearchParams = { mode?: string; notice?: string; page?: string; category?: string };

function positiveInteger(value: string | undefined): number | undefined {
  if (!value || !/^[1-9]\d*$/.test(value)) return undefined;
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : undefined;
}

async function FindWorkContent({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const query = await searchParams;
  const mode = query.mode === "post" ? "post" : "work";
  const page = positiveInteger(query.page) ?? 1;
  const category = positiveInteger(query.category);
  return <Marketplace key={`${mode}-${category ?? "all"}`} initialBrowse={mode} urlBrowse initialPage={page} initialCategory={category} initialNotice={query.notice === "deleted" ? "Requirement deleted." : ""} />;
}

export default function FindWorkPage(props: { searchParams: Promise<SearchParams> }) {
  return <Suspense fallback={<HomeSkeleton />}><FindWorkContent {...props} /></Suspense>;
}
