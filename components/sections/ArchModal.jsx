"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ArchModal({ title, views, source, theme, onClose }) {
  const [view, setView] = useState(0);
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const close = () => closeRef.current();

  useEffect(() => {
    const opener = document.activeElement;
    dialogRef.current.querySelector('[aria-label="Close"]')?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      // Keep Tab inside the dialog.
      const items = dialogRef.current.querySelectorAll("button, a[href], iframe");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The dialog already has a title and theme, and the page's own toolbar covers its controls.
  const onFrameLoad = (e) => {
    try {
      const style = document.createElement("style");
      style.textContent = ".toolbar, .header { display: none !important; }";
      e.currentTarget.contentDocument.head.append(style);
      // Forward Escape from inside the same-origin page too.
      e.currentTarget.contentWindow.addEventListener("keydown", (ev) => ev.key === "Escape" && close());
    } catch {
      /* cross-origin: ignore */
    }
  };

  const current = views[view];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={close}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} architecture`}
        className="flex max-h-[92vh] w-[min(1040px,100%)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_64px_rgb(0_0_0/0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-3">
          <div className="flex flex-wrap items-center gap-4">
            <h3 className="text-[16px]">{title}</h3>
            {views.length > 1 && (
              <div className="flex gap-1" role="group" aria-label="Diagram">
                {views.map((v, i) => (
                  <button
                    key={v.slug}
                    type="button"
                    aria-pressed={i === view}
                    onClick={() => setView(i)}
                    className={cn(
                      "h-8 cursor-pointer rounded-md px-3 text-[13px] font-medium transition-colors",
                      i === view ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {source && (
              <Button asChild variant="outline" size="sm">
                <a href={source} target="_blank" rel="noreferrer">
                  Code <ArrowUpRight strokeWidth={1.5} />
                </a>
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={close} aria-label="Close">
              <X strokeWidth={1.5} />
            </Button>
          </div>
        </div>
        <iframe
          key={current.slug}
          onLoad={onFrameLoad}
          src={`/architecture/${current.slug}.html?theme=${theme}`}
          title={`${title}: ${current.label} diagram`}
          className="h-[72vh] w-full border-0 bg-background"
        />
      </div>
    </div>
  );
}
