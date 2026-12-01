import { Suspense } from "react";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import GitHubSection from "@/components/GitHubSection";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SectionDivider from "@/components/SectionDivider";
import Shelves from "@/components/Shelves";
import Stack from "@/components/Stack";
import { SITE_URL } from "@/lib/site";

/* Données structurées (schema.org) : la personne derrière le site. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tony Cseresznyak",
  jobTitle: "Développeur full-stack",
  url: SITE_URL,
  sameAs: ["https://github.com/TonyCse", "https://www.linkedin.com/in/tony-cseresznyak/"],
  knowsAbout: ["React", "Next.js", "TypeScript"],
};

export default function Home() {
  return (
    <main id="top" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <Banner />
      <Hero />
      <SectionDivider />
      <Stack />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Suspense fallback={null}>
        <GitHubSection />
      </Suspense>
      <SectionDivider />
      <Shelves />
      <SectionDivider />
      <Contact />
      <Footer />
    </main>
  );
}
