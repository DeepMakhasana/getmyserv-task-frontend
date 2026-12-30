"use client";

import { Button } from "@/components/ui/button";

export default function RequirementError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="mx-auto max-w-xl px-5 py-16"><h1 className="font-heading text-2xl font-bold">Could not load this requirement</h1><p className="mt-3 text-muted-foreground">Please check the connection and try again.</p><Button className="mt-6" onClick={reset}>Try again</Button></main>;
}
