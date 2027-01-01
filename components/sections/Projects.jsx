"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ArchModal } from "./ArchModal";
import projects from "@/data/projects.json";

const linkClass = "inline-flex min-h-11 cursor-pointer items-center font-medium text-primary underline-offset-4 hover:underline";
const ext = { target: "_blank", rel: "noreferrer" };

function archViews(arch) {
  return Array.isArray(arch) ? arch : [{ label: "Architecture", slug: arch }];
}

/** Static preview in the site's colours; opens the interactive diagram. Scrolls sideways on phones to stay readable. */
function Diagram({ project, onOpen }) {
  const { slug, width, height } = project.diagram;
  return (
    <div className="overflow-x-auto rounded-xl bg-secondary md:col-span-12">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open the interactive ${project.name} architecture diagram`}
        className="block w-full min-w-[820px] cursor-pointer p-6 md:min-w-0 md:p-10"
      >
        {["light", "dark"].map((theme) => (
          <img
            key={theme}
            src={`/assets/architecture/${slug}-${theme}.webp`}
            alt=""
            width={width}
            height={height}
            loading="lazy"
            className={theme === "light" ? "mx-auto h-auto dark:hidden" : "mx-auto hidden h-auto dark:block"}
          />
        ))}
      </button>
    </div>
  );
}

export function Projects() {
  const [modal, setModal] = useState(null);

  return (
    <section id="projects" className="mx-auto w-[min(1120px,calc(100%-48px))] py-24 md:py-32">
      <h2 className="text-[16px] font-medium text-muted-foreground">Work</h2>

      <div className="mt-6 border-b border-border">
        {projects.map((p, i) => (
          <details key={p.name} open={i === 0} className="group border-t border-border">
            <summary className="flex cursor-pointer items-center gap-6 py-6 md:py-7">
              <h3 className="flex flex-1 flex-col gap-1 tracking-normal md:flex-row md:items-baseline md:justify-between md:gap-8">
                <span className="text-[clamp(28px,4vw,44px)] leading-[1.1] tracking-[-0.03em] transition-colors [summary:hover_&]:text-primary">
                  {p.name}
                </span>
                <span className="text-[16px] font-normal text-muted-foreground">{p.summary}</span>
              </h3>
              <Plus
                className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </summary>

            <div className="grid gap-10 pt-2 pb-12 md:grid-cols-12">
              <div className="grid content-start gap-6 md:col-span-5">
                <p className="text-[18px] leading-[1.6]">{p.detail}</p>
                <p className="text-[15px] text-muted-foreground">{p.skills.slice(0, 4).join(", ")}</p>
                <div className="flex flex-wrap gap-x-6 text-[16px]">
                  {p.demo && (
                    <a href={p.demo} {...ext} className={linkClass}>
                      Watch demo
                    </a>
                  )}
                  <button type="button" className={linkClass} onClick={() => setModal(p)}>
                    Architecture
                  </button>
                  {p.source && (
                    <a href={p.source} {...ext} className={linkClass}>
                      Code
                    </a>
                  )}
                </div>
              </div>
              {p.preview && (
                <img
                  src={`/assets/${p.preview}`}
                  alt={`${p.name} dashboard`}
                  width={1400}
                  height={952}
                  loading="lazy"
                  className="h-auto w-full rounded-xl border border-border bg-white p-4 md:col-span-7"
                />
              )}
              {p.diagram && <Diagram project={p} onOpen={() => setModal(p)} />}
            </div>
          </details>
        ))}
      </div>

      {modal && (
        <ArchModal
          title={modal.name}
          views={archViews(modal.architecture)}
          source={modal.source}
          theme={document.documentElement.classList.contains("dark") ? "dark" : "light"}
          onClose={() => setModal(null)}
        />
      )}
    </section>
  );
}
