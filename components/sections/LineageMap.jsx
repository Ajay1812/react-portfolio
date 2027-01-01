"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Hero visual: sources on the left, processing in the middle, shipped projects on the right.
// Which source and engine feed each project comes from the descriptions in data/projects.json.
const W = 150;
const H = 46;
const X = [75, 315, 545];

const sources = [
  { t: "S3", s: "orders, reviews", y: 110 },
  { t: "Kafka", s: "GPS, weather", y: 190 },
  { t: "Reddit API", s: "posts", y: 270 },
  { t: "Flight data", s: "delays, cancellations", y: 350 },
  { t: "Topic queue", s: "SQLite", y: 430 },
];

const engines = [
  { t: "Databricks", s: "Delta, Unity Catalog", y: 140 },
  { t: "Spark", s: "streaming, batch", y: 240 },
  { t: "Airflow", s: "daily DAGs", y: 340 },
  { t: "LangGraph", s: "agent", y: 440 },
];

export const shipped = [
  {
    id: "pipeplatter",
    t: "Pipeplatter",
    s: "25 dbt models",
    y: 60,
    from: [0],
    via: [0, 2],
    about:
      "Food delivery lakehouse: S3 orders and reviews through a 25-model dbt medallion on Databricks, served as dashboards, text-to-SQL and RAG search.",
    result: "25 dbt models, 7 domains, 5 gold marts",
  },
  {
    id: "cityflux",
    t: "CityFlux",
    s: "−40% decision lag",
    y: 160,
    from: [1],
    via: [1],
    about: "Kafka and Spark streaming over vehicle, GPS and weather events, queried through Glue, Athena and Redshift.",
    result: "40% lower decision lag, ~35% faster reporting",
  },
  {
    id: "redditflow",
    t: "RedditFlow",
    s: "daily ETL",
    y: 260,
    from: [2],
    via: [1, 2],
    about: "Scheduled PySpark ETL that lands query-ready Reddit data in Athena and Redshift.",
    result: "Runs on a schedule in Airflow",
  },
  {
    id: "skylake",
    t: "SkyLake",
    s: "Iceberg on S3",
    y: 360,
    from: [3],
    via: [1, 2],
    about: "Flight delay lakehouse with incremental Iceberg ingestion, automatic Glue registration and Athena queries.",
    result: "Incremental ingestion, orchestrated end to end",
  },
  {
    id: "rundown",
    t: "Rundown",
    s: "runs a channel",
    y: 460,
    from: [4],
    via: [3],
    about: "An agent that scripts, voices, renders and publishes Data Pipeline Diaries videos end to end.",
    result: "Publishes to YouTube and Instagram",
  },
];

const curve = (x1, y1, x2, y2) => {
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
};

const edges = shipped.flatMap((p, pi) =>
  p.from.flatMap((s) =>
    p.via.flatMap((m) => [
      { p: pi, d: curve(X[0] + W / 2, sources[s].y, X[1] - W / 2, engines[m].y) },
      { p: pi, d: curve(X[1] + W / 2, engines[m].y, X[2] - W / 2, p.y) },
    ])
  )
);

function Node({ x, y, t, s }) {
  return (
    <g transform={`translate(${x - W / 2},${y - H / 2})`}>
      <rect width={W} height={H} rx={8} className="fill-card stroke-edge" />
      <text x={12} y={20} className="fill-foreground text-[13px] font-medium">{t}</text>
      <text x={12} y={36} className="fill-faint text-[11px]">{s}</text>
    </g>
  );
}

export function LineageMap({ active, onActive, className }) {
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    setMotion(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <svg viewBox="0 0 620 490" className={className} role="group" aria-label="Data lineage from sources to shipped projects">
      {[
        ["Sources", X[0]],
        ["Processing", X[1]],
        ["Shipped", X[2]],
      ].map(([t, x]) => (
        <text key={t} x={x - W / 2} y={14} className="fill-faint text-[12px] font-medium">
          {t}
        </text>
      ))}

      {edges.map((e, i) => (
        <path
          key={i}
          d={e.d}
          fill="none"
          className={cn(
            "transition-[stroke] duration-200",
            e.p === active ? "stroke-primary [stroke-width:2]" : "stroke-edge [stroke-width:1.5]"
          )}
        />
      ))}

      {motion &&
        edges.map((e, i) => (
          <circle key={`dot-${i}`} r={e.p === active ? 3.5 : 2.5} className="fill-primary" opacity={e.p === active ? 1 : 0.55}>
            <animateMotion dur={`${2.4 + (i % 5) * 0.3}s`} begin={`-${((i * 0.37) % 2).toFixed(2)}s`} repeatCount="indefinite" path={e.d} />
          </circle>
        ))}

      {sources.map((n) => (
        <Node key={n.t} x={X[0]} {...n} />
      ))}
      {engines.map((n) => (
        <Node key={n.t} x={X[1]} {...n} />
      ))}

      {shipped.map((p, i) => (
        <a
          key={p.id}
          href={`#project-${p.id}`}
          onMouseEnter={() => onActive(i)}
          onFocus={() => onActive(i)}
          className="group cursor-pointer outline-none"
          aria-label={`${p.t}: ${p.result}. Jump to project`}
        >
          <g transform={`translate(${X[2] - W / 2},${p.y - H / 2})`}>
            <rect
              width={W}
              height={H}
              rx={8}
              className={cn(
                "transition-[fill] duration-200 group-focus-visible:stroke-ring group-focus-visible:[stroke-width:2]",
                i === active ? "fill-primary" : "fill-foreground"
              )}
            />
            <text x={12} y={20} className={cn("text-[13px] font-medium", i === active ? "fill-primary-foreground" : "fill-background")}>
              {p.t}
            </text>
            <text x={12} y={36} className={cn("text-[11px]", i === active ? "fill-primary-foreground" : "fill-background")} opacity={0.75}>
              {p.s}
            </text>
          </g>
        </a>
      ))}
    </svg>
  );
}
