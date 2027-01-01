"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { useStaggerIn } from "@/lib/motion";
import { DataField } from "./DataField";

export function Hero() {
  const ref = useRef(null);
  useStaggerIn(ref);

  return (
    <section id="home" ref={ref} className="flex min-h-[calc(100svh-64px)] flex-col">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))] pt-16 pb-12 md:pt-24">
        <h1 className="stagger-in text-[clamp(48px,9vw,112px)] leading-[0.96] font-semibold tracking-[-0.045em]">
          Reliable data,
          <br />
          engineered.
        </h1>
        <div className="stagger-in mt-10 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[34ch] text-[20px] leading-[1.5] text-muted-foreground">
            I&apos;m Ajay, a data engineer. I turn messy data into tables people can trust.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#projects">See my work</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="mailto:a.kumar01c@gmail.com">Email me</a>
            </Button>
          </div>
        </div>
      </div>
      <DataField className="min-h-[220px] w-full flex-1 basis-0" />
    </section>
  );
}
