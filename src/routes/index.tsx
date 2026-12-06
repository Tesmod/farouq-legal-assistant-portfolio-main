import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { Hero } from "@/components/case/Hero";
import { About } from "@/components/case/About";
import { Credentials } from "@/components/case/Credentials";
import { Experience } from "@/components/case/Experience";
import { Exhibits } from "@/components/case/Exhibits";
import { Testimony } from "@/components/case/Testimony";
import { Process } from "@/components/case/Process";
import { Contact } from "@/components/case/Contact";
import { Footer } from "@/components/case/Footer";
import { IndexTabs } from "@/components/case/IndexTabs";

const TITLE = "Farouq — Legal Virtual Assistant for European Law Practices";
const DESC = "Organized. Discreet. Dependable. Remote legal and executive assistant supporting solicitors, barristers, notaries and in-house counsel across Europe.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <IndexTabs />
      <main id="main">
        <Hero />
        <About />
        <Credentials />
        <Experience />
        <Exhibits />
        <Testimony />
        <Process />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
