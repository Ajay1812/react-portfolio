"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Blog", href: "https://the-data-diary.vercel.app/", external: true },
  { label: "Contact", href: "#contact" },
];

/** Tracks which in-page section sits under the nav so its link can be marked current. */
function useActiveSection() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const ids = navItems.filter((i) => !i.external).map((i) => i.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const inBand = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inBand.add(e.target.id) : inBand.delete(e.target.id)));
        // Skills is nested inside Experience, so the deepest (last in page order) wins.
        setActive(ids.filter((id) => inBand.has(id)).pop() ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  const link = (item, mobile = false) => {
    const current = !item.external && active === item.href.slice(1);
    return (
      <a
        href={item.href}
        {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...(mobile ? { onClick: () => setOpen(false) } : {})}
        aria-current={current ? "location" : undefined}
        className={cn(
          "inline-flex items-center gap-1 font-medium transition-colors",
          mobile
            ? "h-10 w-full rounded-lg px-3 text-[15px] hover:bg-secondary"
            : "text-[14px] hover:text-foreground",
          current ? "text-foreground" : "text-muted-foreground"
        )}
      >
        {item.label}
        {item.external && <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-label="opens in a new tab" />}
      </a>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-[min(1200px,calc(100%-48px))] items-center justify-between gap-4">
        <a href="#home" className="text-[15px] font-semibold">
          Ajay Kumar
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.label}>{link(item)}</li>
            ))}
          </ul>
          <Button asChild size="sm">
            <a href="/Ajay Kumar - Data Engineer.pdf" target="_blank" rel="noreferrer">
              Resume
            </a>
          </Button>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
          </Button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <ul className="grid gap-1 px-4 py-3">
            {navItems.map((item) => (
              <li key={item.label}>{link(item, true)}</li>
            ))}
            <li>
              <a
                href="/Ajay Kumar - Data Engineer.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-full items-center rounded-lg px-3 text-[15px] font-medium text-primary hover:bg-secondary"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
