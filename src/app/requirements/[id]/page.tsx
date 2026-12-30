import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Marketplace } from "@/components/marketplace";
import { RequirementSkeleton } from "@/components/marketplace/requirement-skeleton";
import type { Quote, RequestItem } from "@/lib/api";
import type { Mode } from "@/components/marketplace/types";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mode?: string; notice?: string; revision?: string; page?: string; category?: string }>;
};

function positiveInteger(value: string | undefined): number | undefined {
  if (!value || !/^[1-9]\d*$/.test(value)) return undefined;
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : undefined;
}

async function Requirement({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) notFound();

  const base = (process.env.BACKEND_URL || "http://localhost:3000").replace(/\/$/, "");
  const [requestResponse, quotesResponse] = await Promise.all([
    fetch(`${base}/requests/${id}`, { cache: "no-store" }),
    fetch(`${base}/quotes?requestId=${id}`, { cache: "no-store" }),
  ]);
  if (requestResponse.status === 404) notFound();
  if (!requestResponse.ok || !quotesResponse.ok) throw new Error("Unable to load requirement details.");

  const [request, quotes] = await Promise.all([
    requestResponse.json() as Promise<RequestItem>,
    quotesResponse.json() as Promise<Quote[]>,
  ]);
  const mode: Mode = query.mode === "work" ? "work" : "post";
  const notices: Record<string, string> = {
    created: `Requirement posted successfully. Your reference is #${request.id}.`,
    updated: "Requirement updated.",
    quoteCreated: "Quote submitted successfully.",
    quoteUpdated: "Quote updated.",
    quoteDeleted: "Quote deleted.",
  };
  return <Marketplace key={`${id}-${query.revision ?? ""}-${mode}`} initialDetail={{ request, quotes, mode, notice: notices[query.notice ?? ""] ?? "", page: positiveInteger(query.page), category: positiveInteger(query.category) }} />;
}

export default function RequirementPage(props: Props) {
  return <Suspense fallback={<RequirementSkeleton page />}><Requirement {...props} /></Suspense>;
}
