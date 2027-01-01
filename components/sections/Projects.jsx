"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArchModal } from "./ArchModal";
import projects from "@/data/projects.json";

const tabs = [
  { id: "all", label: "All" },
  { id: "lakehouse", label: "Lakehouse" },
  { id: "streaming", label: "Streaming" },
  { id: "genai", label: "GenAI" },
];

const shotLabels = {
  dashboard: "Dashboard",
  "sql-chat": "Text-to-SQL chat",
  "airflow-dag": "Airflow DAG",
};

function archViews(arch) {
  if (!arch) return [];
  return Array.isArray(arch) ? arch : [{ label: "Architecture", slug: arch }];
}

// Product screenshots only; architecture PNGs are covered by the diagram modal.
function screenshots(project) {
  return (project.images || [])
    .map((src) => ({ src: `/assets/${src}`, key: src.split("/").pop().replace(/^[^-]+-|\.png$/g, "") }))
    .filter((s) => shotLabels[s.key])
    .map((s) => ({ ...s, label: shotLabels[s.key] }));
}

// Anchor ids the hero lineage map links to, e.g. "project-pipeplatter".
const anchorId = (p) => `project-${p.title.toLowerCase().split(/[^a-z0-9]+/)[0]}`;

const outcomeParts = (p) => (p.outcome ? p.outcome.split(" · ") : []);

function ProjectLinks({ project, onArch }) {
  const views = archViews(project.architecture);
  const ext = { target: "_blank", rel: "noreferrer" };
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {views.length > 0 && (
        <Button variant="outline" size="sm" onClick={() => onArch(project)}>
          View architecture
        </Button>
      )}
      <a href={project.source} {...ext} className="inline-flex items-center gap-1 text-[14px] font-medium text-primary hover:underline underline-offset-4">
        Code <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
      </a>
      {project.demo && (
        <a href={project.demo} {...ext} className="inline-flex items-center gap-1 text-[14px] font-medium text-primary hover:underline underline-offset-4">
          {project.demoType === "video" ? "Demo video" : "Live site"} <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
        </a>
      )}
      {project.channel && (
        <a href={project.channel.href} {...ext} className="inline-flex items-center gap-1 text-[14px] font-medium text-primary hover:underline underline-offset-4">
          {project.channel.label} <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
        </a>
      )}
    </div>
  );
}

function Featured({ project, onArch }) {
  const shots = screenshots(project);
  const [shot, setShot] = useState(0);
  return (
    <article id={anchorId(project)} className="grid gap-8 rounded-2xl border border-border bg-card p-6 md:p-8 lg:grid-cols-12 lg:items-center">
      <div className="grid content-start gap-4 lg:col-span-5">
        <h3 className="text-[24px] leading-tight">{project.title}</h3>
        <p className="text-[15px] leading-[1.65] text-muted-foreground">{project.description}</p>
        <ul className="grid gap-1.5 text-[14px]">
          {outcomeParts(project).map((o) => (
            <li key={o} className="flex gap-2.5">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {o}
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-faint">{project.skills.join(", ")}</p>
        <div className="pt-2">
          <ProjectLinks project={project} onArch={onArch} />
        </div>
      </div>

      {shots.length > 0 && (
        <div className="grid gap-3 lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-border bg-background">
            <img
              key={shots[shot].src}
              src={shots[shot].src}
              alt={`${project.title}: ${shots[shot].label}`}
              width={2940}
              height={1912}
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
          {shots.length > 1 && (
            <div className="flex flex-wrap gap-1" role="group" aria-label="Screenshots">
              {shots.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-pressed={i === shot}
                  onClick={() => setShot(i)}
                  className={cn(
                    "h-8 cursor-pointer rounded-md px-3 text-[13px] font-medium transition-colors",
                    i === shot ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  const [tab, setTab] = useState("all");
  const [modal, setModal] = useState(null);

  const openModal = (project) =>
    setModal({
      title: project.title,
      views: archViews(project.architecture),
      source: project.source,
      dark: document.documentElement.classList.contains("dark"),
    });

  const visible = tab === "all" ? projects : projects.filter((p) => p.category === tab);
  const featured = visible.find((p) => screenshots(p).length > 0);
  const rest = visible.filter((p) => p !== featured);

  return (
    <section id="projects" className="mx-auto w-[min(1200px,calc(100%-48px))] py-20 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[28px] leading-tight">Projects</h2>
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList aria-label="Filter projects">
            {tabs.map((t) => (
              <TabsTrigger key={t.id} value={t.id}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-8 grid gap-8">
        {featured && <Featured key={featured.title} project={featured} onArch={openModal} />}

        {rest.length > 0 && (
          <ul className="divide-y divide-border border-y border-border">
            {rest.map((project) => (
              <li key={project.title} id={anchorId(project)} className="grid gap-4 py-6 md:grid-cols-12 md:gap-8">
                <div className="grid content-start gap-2 md:col-span-7">
                  <h3 className="text-[18px] leading-snug">{project.title}</h3>
                  <p className="line-clamp-3 text-[15px] leading-[1.6] text-muted-foreground">
                    {project.description}
                  </p>
                  {project.outcome && (
                    <p className="text-[14px]">{outcomeParts(project).join(", ")}</p>
                  )}
                </div>
                <div className="grid content-start gap-4 md:col-span-5">
                  <p className="text-[13px] text-faint">{project.skills.join(", ")}</p>
                  <ProjectLinks project={project} onArch={openModal} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {modal && (
        <ArchModal
          title={modal.title}
          views={modal.views}
          source={modal.source}
          theme={modal.dark ? "dark" : "light"}
          onClose={() => setModal(null)}
        />
      )}
    </section>
  );
}
