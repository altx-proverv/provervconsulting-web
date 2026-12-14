import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteMotion from "@/components/SiteMotion";
import HeroSection from "@/components/sections/HeroSection";
import DragSection from "@/components/sections/DragSection";
import ApproachSection from "@/components/sections/ApproachSection";
import AuditSection from "@/components/sections/AuditSection";
import MethodSection from "@/components/sections/MethodSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SectorsSection from "@/components/sections/SectorsSection";
import WhySection from "@/components/sections/WhySection";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
import FounderSection from "@/components/sections/FounderSection";
import FaqSection from "@/components/sections/FaqSection";
import BookSection from "@/components/sections/BookSection";
import { faqs, site } from "@/content/site";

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
        <DragSection />
        <ApproachSection />
        <AuditSection />
        <MethodSection />
        <ServicesSection />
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
