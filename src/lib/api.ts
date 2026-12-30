export type Category = { id: number; name: string };
export type City = { id: number; name: string };
export type RequestItem = { id: number; title: string; summary: string; city: string; cityId: number; budget: string; categoryId: number; category: Category; quoteCount: number; createdAt: string; updatedAt: string };
export type RequestPage = { items: RequestItem[]; page: number; pageSize: number; total: number; totalPages: number };
export type Quote = { id: number; providerName: string; message: string; amount: string; requestId: number; createdAt: string; updatedAt: string };
export type RequestInput = { title: string; summary: string; cityId: number; budget: number; categoryId: number };
export type QuoteInput = { providerName: string; message: string; amount: number; requestId: number };

async function call<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api/backend${path}`, { method, cache: "no-store", headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error("Could not connect to the service. Please try again.");
  }
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    const message = data?.message;
    throw new Error(typeof message === "string" ? message : Array.isArray(message) ? message.join(", ") : "Something went wrong. Please try again.");
  }
  return response.json() as Promise<T>;
}

export const api = {
  categories: () => call<Category[]>("/categories"),
  cities: () => call<City[]>("/cities"),
  requests: (categoryId?: number, page = 1) => {
    const params = new URLSearchParams({ page: String(page) });
    if (categoryId) params.set("categoryId", String(categoryId));
    return call<RequestPage>(`/requests?${params}`);
  },
  request: (id: number) => call<RequestItem>(`/requests/${id}`),
  createRequest: (data: RequestInput) => call<RequestItem>("/requests", "POST", data),
  updateRequest: (id: number, data: RequestInput) => call<RequestItem>(`/requests/${id}`, "PATCH", data),
  deleteRequest: (id: number) => call<RequestItem>(`/requests/${id}`, "DELETE"),
  quotes: (requestId: number) => call<Quote[]>(`/quotes?requestId=${requestId}`),
  quote: (id: number) => call<Quote>(`/quotes/${id}`),
  createQuote: (data: QuoteInput) => call<Quote>("/quotes", "POST", data),
  updateQuote: (id: number, data: QuoteInput) => call<Quote>(`/quotes/${id}`, "PATCH", data),
  deleteQuote: (id: number) => call<Quote>(`/quotes/${id}`, "DELETE"),
};
