import "./globals.css";
import { Schibsted_Grotesk } from "next/font/google";
import { ThemeProvider, ThemeInitScript } from "@/components/theme-provider";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata = {
  title: "Ajay Kumar — Data Engineer",
  description:
    "Data Engineer building Databricks / PySpark / Delta Lake pipelines with validation built in. 100 GB/day migrated, 50+ tables under DQ checks. Open to DE & Analytics Engineer roles.",
  metadataBase: new URL("https://ajaynf.netlify.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ajay Kumar — Data Engineer",
    description:
      "Data Engineer building Databricks / PySpark / Delta Lake pipelines with validation built in. Open to DE & Analytics Engineer roles.",
    url: "https://ajaynf.netlify.app/",
    siteName: "Ajay Kumar — Data Engineer",
    images: [{ url: "/assets/og-cover.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajay Kumar — Data Engineer",
    description:
      "Data Engineer building Databricks / PySpark / Delta Lake pipelines with validation built in.",
    images: ["/assets/og-cover.png"],
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1014" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={schibsted.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <ThemeInitScript />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
