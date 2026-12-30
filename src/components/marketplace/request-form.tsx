"use client";

import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CategoryCombobox } from "./category-combobox";
import { CityCombobox } from "./city-combobox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Category, City, RequestItem } from "@/lib/api";
import { Aside, Field } from "./shared";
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
      <Aside
        title="A little detail goes a long way"
        text="A clear title, useful description and realistic budget help providers send more relevant quotes."
      />
    </div>
  );
}
