"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useStaggerIn } from "@/lib/motion";
import { LineageMap, shipped } from "./LineageMap";

const trackRecord = [
  { value: "100 GB/day", note: "moved from Informatica to Databricks" },
  { value: "50+ tables", note: "checked by a DQ framework on every run" },
  { value: "−50%", note: "Spark job runtime after tuning" },
  { value: "1 book", note: "published on Amazon KDP" },
];

export function Hero() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useStaggerIn(ref);
  const p = shipped[active];

  return (
    <section id="home" ref={ref} className="border-b border-border">
      <div className="mx-auto grid w-[min(1200px,calc(100%-48px))] gap-10 py-12 md:min-h-[calc(100svh-64px-136px)] md:grid-cols-12 md:items-center md:gap-8 md:py-16">
        <div className="grid content-start gap-6 md:col-span-5">
          <p className="stagger-in flex items-center gap-2 text-[14px] text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Open to remote data engineering roles
          </p>
          <h1 className="stagger-in text-[clamp(38px,4.6vw,58px)] leading-[1.02] font-bold tracking-[-0.03em] text-balance">
            Every line on this map is a pipeline I built
          </h1>
          <p className="stagger-in max-w-[40ch] text-[17px] leading-[1.6] text-muted-foreground">
            I&apos;m Ajay, a data engineer on Databricks, PySpark and Delta Lake. Sources on the
            left, what I shipped on the right.
          </p>
          <div className="stagger-in flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#projects">View projects</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="mailto:a.kumar01c@gmail.com">Email me</a>
            </Button>
          </div>

          <div className="stagger-in max-md:hidden rounded-xl border border-border bg-card p-5" aria-live="polite">
            <p className="text-[18px] font-semibold">{p.t}</p>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-muted-foreground">{p.about}</p>
            <p className="mt-2 text-[14px] font-medium text-primary">{p.result}</p>
          </div>
        </div>

        <div className="stagger-in min-w-0 md:col-span-7">
          {/* Small screens keep the real map at a readable size and scroll it sideways. */}
          <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
            <LineageMap active={active} onActive={setActive} className="w-full max-md:w-[620px] max-md:max-w-none" />
          </div>
          <p className="mt-3 text-[13px] text-faint">
            <span className="md:hidden">Swipe to see the whole map, tap a project to jump to it</span>
            <span className="max-md:hidden">Hover or tab to a project to trace its data, click to jump to it</span>
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <dl className="mx-auto grid w-[min(1200px,calc(100%-48px))] gap-6 py-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {trackRecord.map((row) => (
            <div key={row.value} className="flex flex-col gap-1">
              <dt className="order-2 text-[14px] text-muted-foreground">{row.note}</dt>
              <dd className="order-1 text-[26px] font-semibold tracking-[-0.01em] tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
