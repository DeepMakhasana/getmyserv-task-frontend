import { Marketplace } from "@/components/marketplace";
import { Suspense } from "react";
import { HomeSkeleton } from "@/components/marketplace/home-skeleton";

async function HomeContent({ searchParams }: { searchParams: Promise<{ mode?: string; notice?: string }> }) {
  const query = await searchParams;
  const initialBrowse = query.mode === "post" || query.mode === "work" ? query.mode : undefined;
  return <Marketplace initialBrowse={initialBrowse} initialNotice={query.notice === "deleted" ? "Requirement deleted." : ""} />;
}

export default function Home(props: { searchParams: Promise<{ mode?: string; notice?: string }> }) {
  return <Suspense fallback={<HomeSkeleton />}><HomeContent {...props} /></Suspense>;
}
