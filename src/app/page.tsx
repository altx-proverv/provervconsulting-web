import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Method from "@/components/Method";
import Services from "@/components/Services";
import BookCall from "@/components/BookCall";
import Portrait from "@/components/Portrait";
import {
  aiDoes,
  auditOutline,
  drivers,
  faqs,
  fitNo,
  fitYes,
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
      areaServed: { "@type": "Country", name: "United States" },
      serviceType: "Business operations consulting",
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
        <section id="top" className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <h1 className="display reveal">Your business operations could cost less.</h1>
                <div className="hero-rule" aria-hidden="true" />
              </div>
              <div>
                <p className="lede reveal reveal-2">
                  AI-powered business operations consulting for US B2B service companies. We audit how the work actually gets done,
                  find where cost and effort leak out, and design a leaner way to run it.
                </p>
                <div className="hero-actions reveal reveal-3">
                  <a href="#book" className="btn">Book a free discovery call</a>
                  <a href="#method" className="link">See how we work</a>
                </div>
              </div>
            </div>
            <div className="hero-fit">
              <p className="small">Who it&apos;s for</p>
              <p className="body">
                Startups and small to mid-sized companies that sell services to other businesses, and whose costs have grown faster
                than their clarity. We focus on the United States and welcome companies from anywhere.
              </p>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="section" aria-labelledby="problem-h">
          <div className="wrap split">
            <div>
              <h2 id="problem-h" className="h2">Growth adds cost faster than it adds clarity.</h2>
              <p className="body" style={{ marginTop: 24 }}>
                Service businesses rarely overspend in one obvious place. Cost builds up in the gaps between people, tools and teams,
                and it hides inside work that looks normal. Sound familiar?
              </p>
            </div>
            <ul className="rule-list symptoms">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Where costs hide */}
        <section className="section" aria-labelledby="drivers-h">
          <div className="wrap">
            <div className="split" style={{ marginBottom: 48 }}>
              <h2 id="drivers-h" className="h2">Where operating cost hides.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                In every review we look for the same six sources of waste. Most functions have at least three.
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

        {/* Method */}
        <section id="method" className="section" aria-labelledby="method-h">
          <div className="wrap">
            <div className="split">
              <h2 id="method-h" className="h2">Four stages. You decide how far to go.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                Every engagement starts with an Audit of one function. Each stage ends with a written deliverable, and you choose
                whether to continue.
              </p>
            </div>
            <Method />
            <p className="small" style={{ marginTop: 40, maxWidth: "70ch" }}>
              We audit, diagnose, design and advise. Your team keeps running the business: we don&apos;t take over day-to-day operations.
            </p>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section" aria-labelledby="services-h">
          <div className="wrap">
            <div className="split" style={{ marginBottom: 56 }}>
              <h2 id="services-h" className="h2">Ten functions we review.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                We aren&apos;t tied to one department. Start with the function that costs you most, and we apply the same four stages to it.
              </p>
            </div>
            <Services />
          </div>
        </section>

        {/* Human + AI */}
        <section className="section" aria-labelledby="ai-h">
          <div className="wrap">
            <div className="split">
              <h2 id="ai-h" className="h2">Process first. AI where it earns its place.</h2>
              <p className="lede" style={{ alignSelf: "end" }}>
                AI makes the analysis faster and wider. People who have run operations decide what it means. And we fix a process
                before we automate it, because automating a broken process only makes it fail faster.
              </p>
            </div>
            <div className="pair">
              <div className="pane">
                <h3 className="h3">What AI does</h3>
                <ul>
                  {aiDoes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="pane is-human">
                <h3 className="h3">What we do</h3>
                <ul>
                  {peopleDo.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Fit */}
        <section id="fit" className="section" aria-labelledby="fit-h">
          <div className="wrap split">
            <div>
              <h2 id="fit-h" className="h2">Built for service businesses.</h2>
              <p className="body" style={{ marginTop: 24 }}>
                Our focus is the United States, and we work with service companies from other countries too. If you&apos;re not sure you fit, ask on the call.
              </p>
            </div>
            <div className="fit">
              <div>
                <h3 className="h3">We work with</h3>
                <ul className="rule-list">
                  {fitYes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="no">
                <h3 className="h3">Not a fit</h3>
                <ul className="rule-list">
                  {fitNo.map((x) => (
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

        {/* Founder */}
        <section className="section" aria-labelledby="founder-h">
          <div className="wrap founder">
            <Portrait photo={founder.photo} initials={founder.initials} name={founder.name} />
            <div>
              <p className="quote">
                &ldquo;Most operating cost isn&apos;t spent on purpose. It accumulates. Our job is to make it visible, then make it smaller.&rdquo;
              </p>
              <h2 id="founder-h" className="h3" style={{ marginTop: 32 }}>{founder.name}, {founder.title}</h2>
              <p className="body" style={{ marginTop: 8 }}>
                Hemal has spent about two decades running and improving operations at global technology companies, across vendor
                strategy, commercial programs and service operations. He founded ProVerv to bring that operating discipline to growing
                service businesses, at a scope and price that fits them.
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
              A free 30-minute call. Tell us about one function or workflow, and we&apos;ll tell you honestly whether an Audit would pay
              off. Takes about a minute to book.
            </p>
            <BookCall />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
