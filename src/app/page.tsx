import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteMotion from "@/components/SiteMotion";
import { faqs, site } from "@/content/site";
import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import MethodSection from "@/components/sections/MethodSection";
import CostDriversSection from "@/components/sections/CostDriversSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AiSection from "@/components/sections/AiSection";
import SectorsSection from "@/components/sections/SectorsSection";
import WhySection from "@/components/sections/WhySection";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
import FounderSection from "@/components/sections/FounderSection";
import FaqSection from "@/components/sections/FaqSection";
import BookSection from "@/components/sections/BookSection";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: site.name,
      legalName: site.entity,
      url: site.url,
      email: site.email,
      description: site.description,
      serviceType: "Business operations consulting",
      sameAs: [site.linkedinCompany, site.linkedinFounder].filter(Boolean),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main">
        <HeroSection />
        <ProblemSection />
        <MethodSection />
        <CostDriversSection />
        <ServicesSection />
        <AiSection />
        <SectorsSection />
        <WhySection />
        <CaseStudiesSection />
        <FounderSection />
        <FaqSection />
        <BookSection />
      </main>
      <Footer />
      <SiteMotion />
    </>
  );
}
