import type { Metadata } from "next";
import { Marketplace } from "@/components/marketplace";

export const metadata: Metadata = {
  title: "Post a Requirement | GetMyServ",
};

export default function PostRequirementPage() {
  return <Marketplace initialForm />;
}
