import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Method from "@/components/Method";
import Services from "@/components/Services";
import BookButton from "@/components/BookButton";
import Portrait from "@/components/Portrait";
import BusinessOperationsEcosystem from "@/components/BusinessOperationsEcosystem";
import {
  aiStages,
  auditOutline,
  caseStudies,
  drivers,
  faqs,
  outOfScope,
  sectors,
  peopleDo,
  problems,
  reasons,
  site,
  founder,
  team,
} from "@/content/site";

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
        {/* Hero */}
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

        {/* Problem */}
        <section className="section" aria-labelledby="problem-h">
          <div className="wrap split">
            <div>
              <h2 id="problem-h" className="h2">Growth adds cost faster than it adds clarity.</h2>
              <p className="body" style={{ marginTop: 24 }}>
                Organizations rarely overspend in one obvious place. Cost builds up in the gaps between people, tools and teams, and
                it hides inside work that looks normal.
              </p>
            </div>
            <ul className="rule-list symptoms">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Method */}
        <section id="method" className="section" aria-labelledby="method-h">
          <div className="wrap">
            <div className="split">
              <h2 id="method-h" className="h2">Four stages. You decide how far to go.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                Our service is the Business Operations Audit, delivered in four stages. The first stage is always the first paid
                engagement, each stage ends with a written deliverable, and you choose whether to continue.
              </p>
            </div>
            <Method />
            <p className="note small" style={{ marginTop: 40 }}>
              Implementation is your team&apos;s responsibility. We design the solution and advise you through it; we don&apos;t take over
              your day-to-day operations.
            </p>
          </div>
        </section>

        {/* Where costs hide */}
        <section className="section" aria-labelledby="drivers-h">
          <div className="wrap">
            <div className="split" style={{ marginBottom: 48 }}>
              <h2 id="drivers-h" className="h2">Where operating cost hides.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                Within the function or workflow in scope, every Audit examines six common sources of operating cost.
              </p>
            </div>
            <div className="drivers">
              {drivers.map((d) => (
                <div key={d.name}>
                  <h3 className="h3">{d.name}</h3>
                  <p className="body">{d.text}</p>
                </div>
              ))}
            </div>
            <p className="note small">
              What you save depends on the function, where it starts, the scope we agree and how much of the plan you put into
              practice. We only put a number on an opportunity when your own data supports it.
            </p>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section" aria-labelledby="services-h">
          <div className="wrap">
            <div className="split" style={{ marginBottom: 56 }}>
              <h2 id="services-h" className="h2">Functions we advise on.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                Each engagement focuses on one function or workflow at a time: the one you prioritize, or the one the Audit
                identifies.
              </p>
            </div>
            <Services />
          </div>
        </section>

        {/* AI enablement */}
        <section className="section" aria-labelledby="ai-h">
          <div className="wrap">
            <div className="split">
              <h2 id="ai-h" className="h2">How AI supports the work.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                AI makes every stage of our consulting faster and better evidenced. People who have run operations decide what it
                means. We fix the process before we automate it, because automating a broken process only makes it fail faster.
              </p>
            </div>
            <div className="ai-stages">
              {aiStages.map((a) => (
                <div key={a.name}>
                  <h3 className="h3">{a.name}</h3>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>
            <div className="pane is-human" style={{ marginTop: 32 }}>
              <h3 className="h3">What our people do</h3>
              <ul>
                {peopleDo.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Fit */}
        <section id="fit" className="section" aria-labelledby="fit-h">
          <div className="wrap split">
            <div>
              <h2 id="fit-h" className="h2">Industries and sectors served.</h2>
              <p className="body" style={{ marginTop: 24 }}>
                ProVerv serves B2B service organizations and public sector institutions globally.
              </p>
            </div>
            <div className="fit">
              <div>
                <h3 className="h3">Sectors served</h3>
                <ul className="rule-list">
                  {sectors.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="no">
                <h3 className="h3">Outside our scope</h3>
                <ul className="rule-list">
                  {outOfScope.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="section" aria-labelledby="why-h">
          <div className="wrap split">
            <div>
              <h2 id="why-h" className="h2">Why ProVerv.</h2>
              <div className="pane" style={{ marginTop: 40 }}>
                <h3 className="h3">What an Audit report contains</h3>
                <ol className="report-outline">
                  {auditOutline.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="reasons" style={{ alignSelf: "start" }}>
              {reasons.map((r) => (
                <div key={r.name}>
                  <h3 className="h3">{r.name}</h3>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case studies */}
        <section id="case-studies" className="section" aria-labelledby="cases-h">
          <div className="wrap">
            <div className="split">
              <h2 id="cases-h" className="h2">Case studies.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                Work at three levels: a whole operation, one function, and one specific problem. Client names are withheld.
              </p>
            </div>
            <div className="cases">
              {caseStudies.map((c) => (
                <article key={c.title} className="case">
                  <p className="level">{c.level}</p>
                  <h3>{c.title}</h3>
                  <dl>
                    <dt>Client</dt>
                    <dd>{c.client}</dd>
                    <dt>Challenge</dt>
                    <dd>{c.challenge}</dd>
                    <dt>What we did</dt>
                    <dd>{c.work}</dd>
                    <dt>Results</dt>
                    <dd>
                      <ul>
                        {c.results.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </dd>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className="section" aria-labelledby="founder-h">
          <div className="wrap founder">
            <Portrait photo={founder.photo} initials={founder.initials} name={founder.name} />
            <div>
              <p className="quote">
                &ldquo;Most operating cost isn&apos;t spent on purpose. It accumulates. Our job is to make it visible, then make it smaller.&rdquo;
              </p>
              <h2 id="founder-h" className="h3" style={{ marginTop: 32 }}>
                <a href={site.linkedinFounder} target="_blank" rel="noopener" className="link">
                  {founder.name}
                </a>
                , {founder.title}
              </h2>
              <p className="body" style={{ marginTop: 8 }}>
                Hemal has spent about two decades running and improving operations, including roles at Google and Amazon, across
                vendor strategy, commercial programs and service operations. He founded ProVerv to bring that operating discipline to
                growing service organizations, at a scope that fits them.
              </p>
            </div>
          </div>
          <div className="wrap">
            <div className="team">
              <h3 id="team-h" className="h3">The team</h3>
              <ul className="team-grid">
                {team.map((m) => (
                  <li key={m.name}>
                    <Portrait photo={m.photo} initials={m.initials} name={m.name} className="portrait portrait-sm" />
                    <p className="team-name">{m.name}</p>
                    <p className="small">{m.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section" aria-labelledby="faq-h">
          <div className="wrap split">
            <h2 id="faq-h" className="h2">Questions, answered.</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <div>{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Book */}
        <section id="book" className="section book" aria-labelledby="book-h">
          <div className="wrap">
            <h2 id="book-h" className="h2">Let&apos;s find out where your business is spending more than it should.</h2>
            <p className="lede" style={{ marginTop: 24 }}>
              A free discovery call. Tell us about one function or workflow, and we&apos;ll tell you honestly whether a Business
              Operations Audit would pay off.
            </p>
            <div className="book-cta">
              <BookButton />
              <p className="small">
                Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
