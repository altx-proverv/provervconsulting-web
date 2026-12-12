import BookButton from "@/components/BookButton";
import BusinessOperationsEcosystem from "@/components/BusinessOperationsEcosystem";

export default function HeroSection() {
  return (
    <section id="top" className="eh" aria-labelledby="eh-h">
      <div className="wrap eh-grid">
        <div className="eh-copy">
          <p className="eh-eyebrow eh-in" style={{ ["--i" as string]: 0 }}>AI-powered business operations consulting</p>
          <h1 id="eh-h" className="eh-title">
            <span className="eh-in" style={{ ["--i" as string]: 1 }}>Complexity in.</span>
            <span className="eh-in" style={{ ["--i" as string]: 2 }}>Clarity out.</span>
          </h1>
          <p className="eh-sub eh-in" style={{ ["--i" as string]: 3 }}>Rethink the way your business operates.</p>
          <div className="eh-actions eh-in" style={{ ["--i" as string]: 4 }}>
            <a href="#method" className="btn">Explore our approach</a>
            <BookButton label="Start a conversation" className="link" />
          </div>
        </div>
        <div className="eh-visual">
          <BusinessOperationsEcosystem />
        </div>
      </div>
      <nav className="wrap eh-strip" aria-label="Our consulting methodology">
        <ol>
          {["Audit", "Diagnose", "Design", "Advise"].map((s, i) => (
            <li key={s} style={{ ["--i" as string]: i }}>
              <a href="#method">
                <span className="eh-strip-n">0{i + 1}</span>
                <span className="eh-strip-t">{s}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="eh-strip-track" aria-hidden="true">
          <span className="eh-strip-runner" />
        </div>
      </nav>
    </section>
  );
}
