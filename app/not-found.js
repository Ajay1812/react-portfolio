import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found | Ajay Kumar" };

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-svh w-[min(1120px,calc(100%-48px))] flex-col items-start justify-center gap-6"
    >
      <h1 className="text-[clamp(40px,7vw,80px)] leading-none tracking-[-0.045em]">Page not found</h1>
      <p className="text-[20px] text-muted-foreground">This link is broken or the page has moved.</p>
      <Button asChild size="lg">
        <Link href="/">Go to the homepage</Link>
      </Button>
    </main>
  );
}
