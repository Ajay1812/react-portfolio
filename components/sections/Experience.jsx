import history from "@/data/history.json";

const year = (d) => d.slice(-4);
const years = ({ startDate, endDate }) =>
  year(startDate) === year(endDate) ? year(startDate) : `${year(startDate)} to ${year(endDate)}`;

// The one number worth remembering from each job.
const headline = {
  "DAETL Solutions": { value: "100 GB", label: "moved every day" },
  "VITISPRO LLC": { value: "55%", label: "lower project cost" },
};

export function Experience() {
  return (
    <section id="experience" className="bg-secondary">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))] py-24 md:py-32">
        <h2 className="text-[16px] font-medium text-muted-foreground">Experience</h2>
        <ol className="mt-10 grid gap-16 md:grid-cols-2 md:gap-12">
          {history.map((job) => (
            <li key={job.organisation}>
              <p className="text-[clamp(64px,9vw,112px)] leading-none font-semibold tracking-[-0.05em]">
                {headline[job.organisation].value}
              </p>
              <p className="mt-3 text-[18px] text-muted-foreground">{headline[job.organisation].label}</p>
              <h3 className="mt-10 text-[20px]">{job.organisation}</h3>
              <p className="text-[16px] text-muted-foreground">
                {job.role}, {years(job)}
              </p>
              <p className="mt-4 max-w-[40ch] text-[18px] leading-[1.6]">{job.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
