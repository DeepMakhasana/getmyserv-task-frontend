"use client";

import type { FormEvent } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CategoryCombobox } from "./category-combobox";
import { CityCombobox } from "./city-combobox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Category, City, RequestItem } from "@/lib/api";
import { Field } from "./shared";
import type { Mode } from "./types";

type Props = {
  categories: Category[];
  categoryError: string;
  cities: City[];
  cityError: string;
  editingRequest: RequestItem | null;
  saving: boolean;
  submitRequest: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  showDetail: (id: number) => Promise<void>;
  showList: (mode?: Mode, category?: string) => Promise<void>;
};
export function RequestForm({
  categories,
  categoryError,
  cities,
  cityError,
  editingRequest,
  saving,
  submitRequest,
  showDetail,
  showList,
}: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <Card className="border-[#e1eae2] shadow-sm">
        <CardContent className="p-6 sm:p-8">
          <p className="mb-7 text-sm leading-6 text-muted-foreground">
            Share a few details so the right people can understand what you
            need. All fields are required.
          </p>
          <form onSubmit={submitRequest} className="space-y-5">
            <Field label="Service category" id="category">
              <CategoryCombobox
                id="category"
                name="category"
                categories={categories}
                defaultValue={editingRequest?.category.name ?? null}
                placeholder="Search service categories"
                required
              />
            </Field>
            <Field label="Requirement title" id="title">
              <Input
                id="title"
                name="title"
                defaultValue={editingRequest?.title}
                placeholder="e.g. Fix a leaking kitchen tap"
                required
              />
            </Field>
            <Field label="Describe what you need" id="summary">
              <Textarea
                id="summary"
                name="summary"
                defaultValue={editingRequest?.summary}
                placeholder="Include the details a service provider should know..."
                rows={5}
                required
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="City" id="city">
                <CityCombobox cities={cities} defaultValue={editingRequest?.city} />
              </Field>
              <Field label="Estimated budget (AED)" id="budget">
                <Input
                  id="budget"
                  name="budget"
                  type="number"
                  min="0.01"
                  max="9999999999.99"
                  step="0.01"
                  defaultValue={editingRequest?.budget}
                  placeholder="e.g. 500"
                  required
                />
              </Field>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                type="submit"
                size="lg"
                disabled={saving || !!categoryError || !categories.length || !!cityError || !cities.length}
              >
                {saving
                  ? "Saving..."
                  : editingRequest
                    ? "Save changes"
                    : "Post requirement"}{" "}
                <ArrowRight />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() =>
                  editingRequest
                    ? void showDetail(editingRequest.id)
                    : void showList("post", "")
                }
              >
                Cancel
              </Button>
            </div>
          </form>
          {!categories.length && !categoryError && (
            <p className="mt-4 text-sm text-muted-foreground">
              No categories are available yet.
            </p>
          )}
          {!cities.length && !cityError && (
            <p className="mt-4 text-sm text-muted-foreground">
              No cities are available yet.
            </p>
          )}
        </CardContent>
      </Card>
      <aside className="h-fit rounded-2xl border border-[#dcebdd] bg-[#eef7ef] p-4">
        <span className="flex size-10 items-center justify-center rounded-xl bg-white text-[#197b4b]">
          <Sparkles className="size-5" />
        </span>
        <h2 className="mt-4 font-heading text-lg font-bold">A little detail goes a long way connection</h2>
        <p className="mt-2 text-sm leading-6 text-[#657669]">
          Help providers understand the job and send you a more useful quote.
        </p>
        <ul className="mt-5 space-y-4 border-t border-[#d6e9d8] pt-5">
          {[
            ["Be specific", "Use a clear title and describe what needs to be done."],
            ["Share the details", "Mention the scope, timing, and any materials involved."],
            ["Set a realistic budget", "Give providers an idea of what you expect to spend."],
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
  );
}
