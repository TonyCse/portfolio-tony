import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import MascotLoader from "@/components/mascot/MascotLoader";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const TITLE = "Tony Cseresznyak — Développeur full-stack orienté front-end";
const DESCRIPTION =
  "Portfolio de Tony Cseresznyak, développeur full-stack orienté front-end (React, Next.js, TypeScript) : projets, parcours et contact. Mobile en France.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Tony Cseresznyak" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "fr_FR",
    siteName: "Tony Cseresznyak",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${caveat.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="px-4">
            <div
              className="col mx-auto min-h-screen w-full max-w-[760px] border-x border-line bg-bg"
            >
              {children}
            </div>
          </div>
          <MascotLoader />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
