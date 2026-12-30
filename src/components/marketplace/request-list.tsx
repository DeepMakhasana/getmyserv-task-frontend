"use client";

import { Fragment } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, PaginationEllipsis } from "@/components/ui/pagination";
import { CategoryCombobox } from "./category-combobox";
import type { Category, RequestItem } from "@/lib/api";
import { Empty, Loading, RequestCard } from "./shared";
import type { Mode } from "./types";

type Props = {
  mode: Mode;
  categories: Category[];
  filter: string;
  onFilterChange: (value: string) => void;
  onApplyFilter: () => void;
  loading: boolean;
  requests: RequestItem[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onOpen: (id: number) => void;
};
export function RequestList({
  mode,
  categories,
  filter,
  onFilterChange,
  onApplyFilter,
  loading,
  requests,
  page,
  totalPages,
  onPageChange,
  onOpen,
}: Props) {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-semibold">
            {mode === "work" ? "Open opportunities" : "All requirements"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse requests and open one to see the details.
          </p>
        </div>
        <div className="w-full sm:w-72">
          <Label htmlFor="filter" className="mb-2">
            Filter by category
          </Label>
          <div className="flex gap-2">
            <CategoryCombobox
              id="filter"
              categories={categories}
              value={filter || null}
              onValueChange={(value) => onFilterChange(value ?? "")}
              placeholder="Search categories"
            />
            <Button
              variant="outline"
              size="icon"
              aria-label="Apply category filter"
              onClick={onApplyFilter}
            >
              <Search />
            </Button>
          </div>
        </div>
      </div>
      {loading ? (
        <Loading />
      ) : requests.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {requests.map((item) => (
            <RequestCard
              key={item.id}
              item={item}
              onOpen={() => onOpen(item.id)}
            />
          ))}
        </div>
      ) : (
        <Empty
          title="No requirements found"
          text="Try another category or check back later."
        />
      )}
      {!loading && totalPages > 1 && (
        <Pagination className="mt-6">
          <PaginationContent>
            {page > 1 && <PaginationItem><PaginationPrevious href="#" onClick={(event) => { event.preventDefault(); onPageChange(page - 1); }} /></PaginationItem>}
            {Array.from(new Set([1, page - 1, page, page + 1, totalPages])).filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b).map((value, index, pages) => (
              <Fragment key={value}>
                {index > 0 && value - pages[index - 1] > 1 && (
                  <PaginationItem><PaginationEllipsis /></PaginationItem>
                )}
                <PaginationItem>
                  <PaginationLink href="#" isActive={value === page} aria-label={`Go to page ${value}`} onClick={(event) => { event.preventDefault(); onPageChange(value); }}>{value}</PaginationLink>
                </PaginationItem>
              </Fragment>
            ))}
            {page < totalPages && <PaginationItem><PaginationNext href="#" onClick={(event) => { event.preventDefault(); onPageChange(page + 1); }} /></PaginationItem>}
          </PaginationContent>
        </Pagination>
      )}
    </section>
  );
}
