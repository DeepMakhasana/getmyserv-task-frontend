"use client";

import type { FormEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Quote, RequestItem } from "@/lib/api";
import { Aside, Field } from "./shared";

type Props = {
  current: RequestItem;
  editingQuote: Quote | null;
  saving: boolean;
  showDetail: (id: number) => Promise<void>;
  submitQuote: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};
export function QuoteForm({
  current,
  editingQuote,
  saving,
  showDetail,
  submitQuote,
}: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <Card className="border-[#e1eae2] shadow-sm">
        <CardContent className="p-6 sm:p-8">
          <Button
            variant="ghost"
            className="mb-5 -ml-2"
            onClick={() => void showDetail(current.id)}
          >
            <ArrowLeft /> Back to requirement
          </Button>
          <p className="mb-6 text-sm text-muted-foreground">
            Your quote for{" "}
            <strong className="text-foreground">{current.title}</strong>. All
            fields are required.
          </p>
          <form onSubmit={submitQuote} className="space-y-5">
            <Field label="Your name or business name" id="providerName">
              <Input
                id="providerName"
                name="providerName"
                defaultValue={editingQuote?.providerName}
                placeholder="e.g. Acme Services"
                required
              />
            </Field>
            <Field label="Your quote (AED)" id="amount">
              <Input
                id="amount"
                name="amount"
                type="number"
                min="0.01"
                max="9999999999.99"
                step="0.01"
                defaultValue={editingQuote?.amount}
                placeholder="e.g. 450"
                required
              />
            </Field>
            <Field label="Message" id="message">
              <Textarea
                id="message"
                name="message"
                defaultValue={editingQuote?.message}
                rows={5}
                placeholder="Introduce yourself and explain what your quote includes..."
                required
              />
            </Field>
            <div className="flex gap-3 pt-2">
              <Button type="submit" size="lg" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingQuote
                    ? "Save quote"
                    : "Submit quote"}{" "}
                <ArrowRight />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => void showDetail(current.id)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <Aside
        title="Make your quote stand out"
        text="Introduce your business and explain what’s included, so the customer can make an informed choice."
      />
    </div>
  );
}
