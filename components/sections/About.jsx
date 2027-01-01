const linkClass = "text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary";
const ext = { target: "_blank", rel: "noreferrer" };

export function About() {
  return (
    <section id="about" className="mx-auto grid w-[min(1120px,calc(100%-48px))] gap-10 py-24 md:grid-cols-12 md:py-32">
      <img
        src="/assets/hero/profile.png"
        alt="Ajay Kumar"
        width={456}
        height={456}
        loading="lazy"
        className="size-36 rounded-full md:col-span-4 md:size-48"
      />
      <div className="grid gap-6 text-[clamp(20px,2.4vw,26px)] leading-[1.5] tracking-[-0.01em] text-muted-foreground md:col-span-8">
        <h2 className="sr-only">About</h2>
        <p>
          I work mostly with <span className="text-foreground">Databricks, PySpark, Delta Lake, dbt and Airflow</span>,
          on Azure and AWS.
        </p>
        <p>
          Outside work I write{" "}
          <a href="https://the-data-diary.vercel.app/" {...ext} className={linkClass}>
            The Data Diary
          </a>
          , make videos as{" "}
          <a href="https://www.youtube.com/@DataPipelineDiaries" {...ext} className={linkClass}>
            Data Pipeline Diaries
          </a>
          , and have published a book on Amazon.
        </p>
      </div>
    </section>
  );
}
