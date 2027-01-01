"use client";

import { useEffect, useState } from "react";
import { BookOpen, Check, Copy, Github, Instagram, Linkedin, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMAIL = "a.kumar01c@gmail.com";

const socialLinks = [
  { label: "Blog: The Data Diary", href: "https://the-data-diary.vercel.app/", Icon: BookOpen },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nf-analyst/?skipRedirect=true", Icon: Linkedin },
  { label: "GitHub", href: "https://github.com/Ajay1812", Icon: Github },
  { label: "YouTube", href: "https://www.youtube.com/@DataPipelineDiaries", Icon: Youtube },
  { label: "Instagram", href: "https://www.instagram.com/datapipelinediaries/", Icon: Instagram },
];

export function Footer() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer id="contact" className="border-t border-border">
      <div className="mx-auto grid w-[min(1200px,calc(100%-48px))] gap-8 py-20 md:grid-cols-12 md:items-end md:py-24">
        <div className="grid gap-3 md:col-span-7">
          <h2 className="text-[clamp(28px,4vw,40px)] leading-tight text-balance">
            Hiring for a data engineering role? Send me the details
          </h2>
          <p className="text-[16px] text-muted-foreground">
            Open to remote data engineering and analytics engineering roles.
          </p>
        </div>
        <div className="grid gap-6 md:col-span-5 md:justify-items-end">
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild size="lg">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </Button>
            <Button variant="outline" size="lg" onClick={copy} aria-live="polite">
              {copied ? <Check strokeWidth={1.5} /> : <Copy strokeWidth={1.5} />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
          <ul className="flex flex-wrap gap-1">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <Button asChild variant="ghost" size="icon">
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                    <Icon strokeWidth={1.5} />
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto w-[min(1200px,calc(100%-48px))] py-6 text-[13px] text-faint">
          &copy; {new Date().getFullYear()} Ajay Kumar
        </p>
      </div>
    </footer>
  );
}
