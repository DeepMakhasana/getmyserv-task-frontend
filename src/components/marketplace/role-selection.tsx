"use client";

import { BriefcaseBusiness, ClipboardList } from "lucide-react";
import { Choice } from "./shared";
import type { Mode } from "./types";

export function RoleSelection({
  onChoose: choose,
}: {
  onChoose: (mode: Mode) => void;
}) {
  return (
    <section className="mx-auto max-w-4xl pt-16 sm:pt-24 md:flex md:min-h-svh md:flex-col md:justify-center md:py-8">
      <div className="text-center">
        <span className="eyebrow">A SIMPLER WAY TO GET THINGS DONE</span>
        <h1 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Good work starts with{" "}
          <span className="text-[#197b4b]">the right connection.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#66766b] sm:text-lg">
          Tell us what brings you here today. We’ll help you take the next step.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <Choice
          icon={<ClipboardList />}
          title="Post a Requirement"
          text="Tell us what you need and invite service providers to send you a quote."
          action="Post a requirement"
          onClick={() => choose("post")}
        />
        <Choice
          icon={<BriefcaseBusiness />}
          title="Find Work"
          text="Explore open requirements, find the right opportunities, and send a quote."
          action="Explore opportunities"
          onClick={() => choose("work")}
        />
      </div>
      <p className="mt-8 text-center text-sm text-[#78877c]">
        Simple to start. Better together.
      </p>
    </section>
  );
}
