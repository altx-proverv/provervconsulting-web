import BookButton from "@/components/BookButton";
import BusinessOperationsEcosystem from "@/components/BusinessOperationsEcosystem";

export default function HeroSection() {
  return (
    <section id="top" className="eh" aria-labelledby="eh-h">
      <div className="eh-bg" aria-hidden="true" />
      <div className="wrap eh-grid">
        <div className="eh-copy">
          <p className="eh-eyebrow eh-in" style={{ ["--i" as string]: 0 }}>AI-powered business operations consulting</p>
          <h1 id="eh-h" className="eh-title">
            <span className="eh-in" style={{ ["--i" as string]: 1 }}>Your Business Operations</span>
            <span className="eh-in" style={{ ["--i" as string]: 2 }}>Could Cost Less.</span>
          </h1>
          <p className="eh-sub eh-in" style={{ ["--i" as string]: 3 }}>
            Human consulting judgment, enhanced by AI-assisted analysis, to uncover operational inefficiencies and identify
            practical cost-optimization opportunities.
          </p>
          <div className="eh-actions eh-in" style={{ ["--i" as string]: 4 }}>
            <BookButton label="Book a Free Discovery Call" className="btn" />
            <a href="#method" className="link">Explore Our Approach</a>
          </div>
        </div>
        <div className="eh-visual">
          <BusinessOperationsEcosystem />
        </div>
      </div>
    </section>
  );
}
