import history from "@/data/history.json";

// Grouped from tools named in data/history.json and data/projects.json.
const skillGroups = [
  {
    label: "Processing and modeling",
    items: ["Databricks", "PySpark", "Spark SQL", "Delta Lake", "Apache Iceberg", "dbt", "SQL", "Python"],
  },
  { label: "Orchestration and streaming", items: ["Airflow", "Azure Data Factory", "Kafka"] },
  { label: "Cloud and storage", items: ["Azure, ADLS Gen2", "AWS S3, Glue, Athena, Redshift"] },
];

const date = (d) => d.replace(",", "");

export function Experience() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto w-[min(1200px,calc(100%-48px))] py-20 md:py-24">
        <h2 className="text-[28px] leading-tight">Experience</h2>

        <ol className="mt-8 divide-y divide-border border-y border-border">
          {history.map((item) => (
            <li key={item.organisation} className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <p className="text-[18px] font-medium">{item.organisation}</p>
                <p className="mt-1 text-[14px] text-muted-foreground">{item.role}</p>
                <p className="mt-1 text-[14px] tabular-nums text-faint">
                  {date(item.startDate)} to {date(item.endDate)}
                </p>
              </div>
              <div className="grid gap-6 md:col-span-8">
                <ul className="grid gap-3 text-[15px] leading-[1.65] text-muted-foreground">
                  {item.experiences.map((e) => (
                    <li key={e} className="flex gap-3">
                      <span className="mt-[10px] size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span className="max-w-[72ch]">{e}</span>
                    </li>
                  ))}
                </ul>
                <dl className="flex flex-wrap gap-x-10 gap-y-4">
                  {[item.metric, item.metric2].filter(Boolean).map((m) => (
                    <div key={m.label} className="flex flex-col">
                      <dt className="order-2 text-[13px] text-muted-foreground">{m.label}</dt>
                      <dd className="order-1 text-[22px] font-medium tabular-nums">{m.value.replace("-", "−")}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>

        <div id="skills" className="mt-20 scroll-mt-20">
          <h2 className="text-[28px] leading-tight">Skills</h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {skillGroups.map((g) => (
              <div key={g.label}>
                <dt className="text-[14px] text-faint">{g.label}</dt>
                <dd className="mt-3">
                  <ul className="grid gap-2 text-[16px]">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
