"use client";

import { ArrowLeft, Check, MapPin, MessageSquare, Pencil, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Quote, RequestItem } from "@/lib/api";
import { Empty } from "./shared";
import { RequirementSkeleton } from "./requirement-skeleton";
import { date, money } from "./utils";
import type { Deletion } from "./types";

type Props = {
  loading: boolean;
  current: RequestItem | null;
  quotes: Quote[];
  onBack: () => void;
  onCreateQuote: () => void;
  onEditRequest: (request: RequestItem) => void;
  onDelete: (item: Deletion) => void;
  onEditQuote: (id: number) => void;
};
export function RequestDetail({
  loading,
  current,
  quotes,
  onBack,
  onCreateQuote,
  onEditRequest,
  onDelete,
  onEditQuote,
}: Props) {
  return loading ? (
    <RequirementSkeleton />
  ) : (
    current && (
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-5">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft /> Back to requirements
          </Button>
          <Card className="border-[#e1eae2] shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="tag">{current.category.name}</span>
                  <h2 className="mt-4 font-heading text-2xl font-bold">
                    {current.title}
                  </h2>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4" /> {current.city} <span>·</span>{" "}
                    Posted {date(current.createdAt)} <span>·</span> Ref #
                    {current.id}
                  </p>
                </div>
                <div className="rounded-xl bg-[#edf7ef] px-4 py-3">
                  <div className="text-xs text-[#637768]">Estimated budget</div>
                  <div className="mt-1 font-heading text-lg font-bold text-[#197b4b]">
                    {money(current.budget)}
                  </div>
                </div>
              </div>
              <div className="mt-8 border-t pt-6">
                <h3 className="font-semibold">About this requirement</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[#5c6c61]">
                  {current.summary}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-2">
                <Button onClick={onCreateQuote}>
                  <MessageSquare /> Send a quote
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onEditRequest(current)}
                >
                  <Pencil /> Edit
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => onDelete({ kind: "request", id: current.id })}
                >
                  <Trash2 /> Delete
                </Button>
              </div>
            </CardContent>
          </Card>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading text-xl font-bold">
                Quotes{" "}
                <span className="text-muted-foreground">({quotes.length})</span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Responses from service providers
              </p>
            </div>
          </div>
          {quotes.length ? (
            quotes.map((quote) => (
              <Card key={quote.id} className="border-[#e1eae2] shadow-sm">
                <CardContent className="p-6">
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{quote.providerName}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {date(quote.createdAt)} · Quote #{quote.id}
                      </p>
                    </div>
                    <strong className="text-[#197b4b]">
                      {money(quote.amount)}
                    </strong>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#5c6c61]">
                    {quote.message}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={loading}
                      onClick={() => onEditQuote(quote.id)}
                    >
                      <Pencil /> Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => onDelete({ kind: "quote", id: quote.id })}
                    >
                      <Trash2 /> Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Empty
              title="No quotes yet"
              text="Quotes will appear here when providers respond."
            />
          )}
        </div>
        <aside className="h-fit rounded-2xl border border-[#dcebdd] bg-[#eef7ef] p-4">
          <span className="flex size-10 items-center justify-center rounded-xl bg-white text-[#197b4b]">
            <Sparkles className="size-5" />
          </span>
          <h2 className="mt-4 font-heading text-lg font-bold">Keep the conversation going</h2>
          <p className="mt-2 text-sm leading-6 text-[#657669]">
            Use the requirement and quotes to understand what each provider can offer.
          </p>
          <ul className="mt-5 space-y-4 border-t border-[#d6e9d8] pt-5">
            {[
              ["Review the details", "Check the job description, location, and estimated budget."],
              ["Compare quotes", "Look at each provider’s price and message to see what they offer."],
              ["Keep information current", "Update the requirement or your quote if the details change."],
            ].map(([title, text]) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#d9efdf] text-[#197b4b]">
                  <Check className="size-3" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-5 text-[#657669]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    )
  );
}
