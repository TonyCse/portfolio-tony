import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import MascotLoader from "@/components/mascot/MascotLoader";
import "./globals.css";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const TITLE = "Tony Cseresznyak — Développeur front-end";
const DESCRIPTION =
  "Portfolio de Tony Cseresznyak, développeur front-end : interfaces nettes, rapides et un peu vivantes.";

/* URL publique du site, utilisée pour les liens absolus (Open Graph). À définir dans les variables Vercel. */
const SITE_URL = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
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
