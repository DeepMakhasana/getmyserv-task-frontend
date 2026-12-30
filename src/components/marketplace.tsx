"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, ClipboardList, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { api, type Category, type City, type Quote, type RequestItem } from "@/lib/api";
import { RoleSelection } from "./marketplace/role-selection";
import { RequestList } from "./marketplace/request-list";
import { RequestForm } from "./marketplace/request-form";
import { RequestDetail } from "./marketplace/request-detail";
import { QuoteForm } from "./marketplace/quote-form";
import { message } from "./marketplace/utils";
import type { Deletion, Mode, View } from "./marketplace/types";

function amount(value: FormDataEntryValue | null): number {
  const text = String(value ?? "").trim();
  if (
    !/^\d+(\.\d{1,2})?$/.test(text) ||
    Number(text) <= 0 ||
    Number(text) > 9999999999.99
  )
    throw new Error(
      "Enter an amount greater than zero, with up to two decimal places.",
    );
  return Number(text);
}
function required(form: FormData, name: string, label: string) {
  const value = String(form.get(name) ?? "").trim();
  if (!value) throw new Error(`${label} is required.`);
  return value;
}

type MarketplaceProps = {
  initialDetail?: { request: RequestItem; quotes: Quote[]; mode: Mode; notice: string; page?: number; category?: number };
  initialBrowse?: Mode;
  initialForm?: boolean;
  initialNotice?: string;
  urlBrowse?: boolean;
  initialPage?: number;
  initialCategory?: number;
};

export function Marketplace({ initialDetail, initialBrowse, initialForm = false, initialNotice = "", urlBrowse = false, initialPage = 1, initialCategory }: MarketplaceProps) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(initialDetail?.mode ?? initialBrowse ?? "post");
  const [view, setView] = useState<View>(initialDetail ? "detail" : initialBrowse ? "list" : initialForm ? "request-form" : "home");
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryError, setCategoryError] = useState("");
  const [cities, setCities] = useState<City[]>([]);
  const [cityError, setCityError] = useState("");
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [filter, setFilter] = useState("");
  const [appliedCategory, setAppliedCategory] = useState<number | undefined>(initialCategory);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(0);
  const listRequest = useRef(0);
  const [current] = useState<RequestItem | null>(initialDetail?.request ?? null);
  const [quotes] = useState<Quote[]>(initialDetail?.quotes ?? []);
  const [editingRequest, setEditingRequest] = useState<RequestItem | null>(
    null,
  );
  const [editingQuote, setEditingQuote] = useState<Quote | null>(null);
  const [deletion, setDeletion] = useState<Deletion | null>(null);
  const [loading, setLoading] = useState(Boolean(initialBrowse));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(initialDetail?.notice ?? initialNotice);

  async function loadCategories() {
    try {
      setCategories(await api.categories());
      setCategoryError("");
    } catch (e) {
      setCategoryError(message(e));
    }
  }
  async function loadCities() {
    try {
      setCities(await api.cities());
      setCityError("");
    } catch (e) {
      setCityError(message(e));
    }
  }
  useEffect(() => {
    let active = true;
    api
      .categories()
      .then((items) => {
        if (active) {
          setCategories(items);
          if (initialCategory) setFilter(items.find((item) => item.id === initialCategory)?.name ?? "");
        }
      })
      .catch((e: unknown) => {
        if (active) setCategoryError(message(e));
      });
    api.cities().then((items) => {
      if (active) setCities(items);
    }).catch((e: unknown) => {
      if (active) setCityError(message(e));
    });
    return () => {
      active = false;
    };
  }, [initialCategory]);

  useEffect(() => {
    if (!initialBrowse) return;
    let active = true;
    const requestId = ++listRequest.current;
    api.requests(initialCategory, initialPage).then((result) => { if (active && requestId === listRequest.current) { setRequests(result.items); setPage(result.page); setTotalPages(result.totalPages); setError(""); } }).catch((e: unknown) => { if (active && requestId === listRequest.current) setError(message(e)); }).finally(() => { if (active && requestId === listRequest.current) setLoading(false); });
    return () => { active = false; };
  }, [initialBrowse, initialCategory, initialPage]);

  async function showList(nextMode = mode, category = filter, nextPage = 1, categoryId?: number) {
    if (initialDetail || initialForm) {
      const query = new URLSearchParams();
      if (nextMode === "post") query.set("mode", "post");
      if (initialDetail?.page) query.set("page", String(initialDetail.page));
      if (initialDetail?.category) query.set("category", String(initialDetail.category));
      router.push(`/find-work${query.size ? `?${query}` : ""}`);
      return;
    }
    const selectedId = categoryId ?? categories.find((item) => item.name === category)?.id;
    if (urlBrowse && (nextPage !== initialPage || selectedId !== initialCategory)) {
      const query = new URLSearchParams(window.location.search);
      query.set("page", String(nextPage));
      if (selectedId) query.set("category", String(selectedId));
      else query.delete("category");
      query.delete("notice");
      setLoading(true);
      router.push(`/find-work?${query}`, { scroll: false });
      return;
    }
    setMode(nextMode);
    setView("list");
    const requestId = ++listRequest.current;
    setLoading(true);
    setError("");
    try {
      const result = await api.requests(selectedId, nextPage);
      if (requestId !== listRequest.current) return;
      setAppliedCategory(selectedId);
      setRequests(result.items);
      setPage(result.page);
      setTotalPages(result.totalPages);
    } catch (e) {
      if (requestId === listRequest.current) setError(message(e));
    } finally {
      if (requestId === listRequest.current) setLoading(false);
    }
  }
  async function showDetail(id: number, success = "") {
    const query = new URLSearchParams({ mode });
    const browsePage = initialDetail?.page ?? (urlBrowse ? page : undefined);
    const browseCategory = initialDetail?.category ?? (urlBrowse ? appliedCategory : undefined);
    if (browsePage) query.set("page", String(browsePage));
    if (browseCategory) query.set("category", String(browseCategory));
    if (success) query.set("notice", success);
    query.set("revision", String(Date.now()));
    router.push(`/requirements/${id}?${query}`);
  }
  function choose(nextMode: Mode) {
    router.push(nextMode === "post" ? "/post-requirement" : "/find-work");
  }
  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const form = new FormData(event.currentTarget);
      const categoryName = required(form, "category", "Category");
      const category = categories.find(
        (item) => item.name.toLowerCase() === categoryName.toLowerCase(),
      );
      if (!category) throw new Error("Choose a category from the list.");
      const cityName = required(form, "city", "City");
      const city = cities.find((item) => item.name === cityName);
      if (!city) throw new Error("Choose a city from the list.");
      const data = {
        title: required(form, "title", "Title"),
        summary: required(form, "summary", "Description"),
        cityId: city.id,
        budget: amount(form.get("budget")),
        categoryId: category.id,
      };
      setSaving(true);
      const result = editingRequest
        ? await api.updateRequest(editingRequest.id, data)
        : await api.createRequest(data);
      await showDetail(
        result.id,
        editingRequest ? "updated" : "created",
      );
    } catch (e) {
      setError(message(e));
    } finally {
      setSaving(false);
    }
  }
  async function editQuote(id: number) {
    setLoading(true);
    setError("");
    try {
      setEditingQuote(await api.quote(id));
      setView("quote-form");
    } catch (e) {
      setError(message(e));
    } finally {
      setLoading(false);
    }
  }
  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!current) return;
    try {
      const form = new FormData(event.currentTarget);
      const data = {
        providerName: required(form, "providerName", "Name"),
        message: required(form, "message", "Message"),
        amount: amount(form.get("amount")),
        requestId: current.id,
      };
      setSaving(true);
      if (editingQuote) await api.updateQuote(editingQuote.id, data);
      else await api.createQuote(data);
      await showDetail(
        current.id,
        editingQuote ? "quoteUpdated" : "quoteCreated",
      );
    } catch (e) {
      setError(message(e));
    } finally {
      setSaving(false);
    }
  }
  async function confirmDelete() {
    if (!deletion) return;
    setSaving(true);
    setError("");
    try {
      if (deletion.kind === "request") {
        await api.deleteRequest(deletion.id);
        setDeletion(null);
        if (initialDetail) {
          const query = new URLSearchParams({ mode, notice: "deleted" });
          if (initialDetail.page) query.set("page", String(initialDetail.page));
          if (initialDetail.category) query.set("category", String(initialDetail.category));
          router.push(`/find-work?${query}`);
          return;
        }
        setNotice("Requirement deleted.");
        await showList();
      } else if (current) {
        await api.deleteQuote(deletion.id);
        setDeletion(null);
        await showDetail(current.id, "quoteDeleted");
      }
    } catch (e) {
      setDeletion(null);
      setError(message(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f8faf7] text-[#172b20]">
      <main className={`mx-auto max-w-6xl px-5 pb-20 sm:px-8 ${view === "home" ? "md:pb-0" : ""}`}>
        {view === "home" ? (
          <RoleSelection onChoose={choose} />
        ) : (
          <div className="pt-8 sm:pt-12">
            <Button
              variant="ghost"
              className="mb-6 -ml-2"
              onClick={() => {
                router.push("/");
              }}
            >
              <ArrowLeft /> Switch role
            </Button>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="eyebrow">
                  {mode === "post" ? "FOR CUSTOMERS" : "FOR SERVICE PROVIDERS"}
                </span>
                <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                  {view === "list"
                    ? mode === "post"
                      ? "Requirements"
                      : "Find your next opportunity"
                    : view === "request-form"
                      ? editingRequest
                        ? "Edit requirement"
                        : "Post a requirement"
                      : view === "quote-form"
                        ? editingQuote
                          ? "Edit quote"
                          : "Send a quote"
                        : "Requirement details"}
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setNotice("");
                    void showList(mode, "");
                    setFilter("");
                  }}
                >
                  <ClipboardList /> Browse requirements
                </Button>
                {mode === "post" && view !== "request-form" && (
                  <Button
                    onClick={() => {
                      router.push("/post-requirement");
                    }}
                  >
                    <Plus /> Post requirement
                  </Button>
                )}
              </div>
            </div>
            {notice && (
              <div
                role="status"
                className="mb-5 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
              >
                <CheckCircle2 className="size-4 shrink-0" />
                {notice}
              </div>
            )}
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
              >
                {error}
              </div>
            )}
            {categoryError && (
              <div
                role="alert"
                className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
              >
                Categories could not be loaded. {categoryError}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => void loadCategories()}
                >
                  Try again
                </Button>
              </div>
            )}
            {view === "request-form" && cityError && (
              <div role="alert" className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                Cities could not be loaded. {cityError}
                <Button variant="outline" size="sm" onClick={() => void loadCities()}>
                  Try again
                </Button>
              </div>
            )}
            {view === "list" && (
              <RequestList
                mode={mode}
                categories={categories}
                filter={filter}
                onFilterChange={setFilter}
                onApplyFilter={() => {
                  if (
                    filter &&
                    !categories.some((category) => category.name === filter)
                  ) {
                    setError(
                      "Choose a category from the list, or clear the filter.",
                    );
                    return;
                  }
                  void showList(mode, filter);
                }}
                loading={loading}
                requests={requests}
                page={page}
                totalPages={totalPages}
                onPageChange={(nextPage) => void showList(mode, "", nextPage, appliedCategory)}
                onOpen={(id) => void showDetail(id)}
              />
            )}
            {view === "request-form" && (
              <RequestForm
                categories={categories}
                categoryError={categoryError}
                cities={cities}
                cityError={cityError}
                editingRequest={editingRequest}
                saving={saving}
                submitRequest={submitRequest}
                showDetail={showDetail}
                showList={showList}
              />
            )}
            {view === "detail" && (
              <RequestDetail
                loading={loading}
                current={current}
                quotes={quotes}
                onBack={() => {
                  setNotice("");
                  void showList();
                }}
                onCreateQuote={() => {
                  setEditingQuote(null);
                  setError("");
                  setNotice("");
                  setView("quote-form");
                }}
                onEditRequest={(request) => {
                  setEditingRequest(request);
                  setError("");
                  setNotice("");
                  setView("request-form");
                }}
                onDelete={setDeletion}
                onEditQuote={(id) => void editQuote(id)}
              />
            )}
            {view === "quote-form" && current && (
              <QuoteForm
                current={current}
                editingQuote={editingQuote}
                saving={saving}
                showDetail={showDetail}
                submitQuote={submitQuote}
              />
            )}
          </div>
        )}
      </main>
      <AlertDialog
        open={!!deletion}
        onOpenChange={(open) => {
          if (!open && !saving) setDeletion(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete this{" "}
              {deletion?.kind === "request" ? "requirement" : "quote"}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {deletion?.kind === "request"
                ? "This permanently deletes the requirement and all its quotes."
                : "This permanently deletes the quote."}{" "}
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={saving}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={saving}
              onClick={() => void confirmDelete()}
            >
              {saving ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
