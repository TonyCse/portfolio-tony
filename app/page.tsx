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

export default function Home() {
  return (
    <main id="top" className="min-h-screen">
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
