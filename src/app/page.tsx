import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Manifesto from "@/components/Manifesto";
import Featured from "@/components/Featured";
import AppDesign from "@/components/AppDesign";
import Catalog from "@/components/Catalog";
import Services from "@/components/Services";
import QA from "@/components/QA";
import QaLabFeature from "@/components/QaLabFeature";
import LogoLabFeature from "@/components/LogoLabFeature";
import ThumbnailLabFeature from "@/components/ThumbnailLabFeature";
import StudioFeature from "@/components/StudioFeature";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Salman Sadiq — UI/UX & Graphic Designer, QA Engineer",
  description:
    "Portfolio of Salman Sadiq, UI/UX & Graphic Designer and QA Engineer at Kakushin, Rawalpindi. Mobile app UI/UX, brand identity, social campaigns, editorial design and product QA — plus free AI tools: QA Lab, Logo Lab, Thumbnail Lab and Salman Studio.",
  path: "/",
});

export default function Home() {
  return (
    <main>
      <Preloader />
      <Hero />
      <Marquee />
      <Manifesto />
      <Featured />
      <AppDesign />
      <Catalog />
      <Services />
      <QA />
      <QaLabFeature />
      <LogoLabFeature />
      <ThumbnailLabFeature />
      <StudioFeature />
      <Experience />
      <Contact />
    </main>
  );
}
