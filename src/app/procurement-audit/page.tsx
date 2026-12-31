import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import SiteMotion from "@/components/SiteMotion";
import PaHeader from "@/components/procurement/PaHeader";
import PaFaq from "@/components/procurement/PaFaq";
import { pa } from "@/content/procurementAudit";
import "./procurement-audit.css";

// LinkedIn ad landing page. Hidden from search (noindex, not in the sitemap) but crawlable,
// so LinkedIn can read it for ad previews. Linked from the Procurement Operations consulting area.
export const metadata: Metadata = {
  title: { absolute: pa.meta.title },
  description: pa.meta.description,
  alternates: { canonical: "/procurement-audit" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    url: "/procurement-audit",
    title: pa.meta.title,
    description: pa.meta.description,
    images: [{ url: "/procurement-audit/hero.webp", width: 1536, height: 1024, alt: pa.hero.imageAlt }],
  },
};

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`sx-eyebrow${light ? " is-light" : ""}`}>{children}</p>;
}

export default function ProcurementAudit() {
  const { hero, intro, problems, categories, savings, approach, ai, deliverables, trust, faq, final } = pa;
  return (
    <>
      <PaHeader />
      <main id="main" className="pa">
        {/* Hero */}
        <section className="pa-hero" id="top" aria-labelledby="pa-h1">
          <div className="wrap pa-hero-grid">
            <div className="pa-hero-copy">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1 id="pa-h1" className="pa-h1">
                {hero.titleA} <em>{hero.titleB}</em>
              </h1>
              <p className="pa-hero-lead">{hero.lead}</p>
              <p className="pa-hero-detail">{hero.detail}</p>
              <div className="pa-hero-cta">
                <BookButton label={hero.cta} className="btn" />
                <p className="pa-under">{hero.under}</p>
              </div>
            </div>
            <figure className="pa-hero-visual">
              <Image src="/procurement-audit/hero.webp" alt={hero.imageAlt} width={1536} height={1024} preload sizes="(max-width: 900px) 100vw, 46vw" />
              <figcaption>
                <strong>{hero.captionTitle}</strong>
                <span>{hero.captionText}</span>
              </figcaption>
            </figure>
          </div>
          <div className="wrap">
            <dl className="pa-strip">
              {hero.strip.map((s) => (
                <div key={s.k}>
                  <dt>{s.k}</dt>
                  <dd>{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Problem intro + 10 problems */}
        <section className="sx pa-problems" id="problems" aria-labelledby="pa-intro-h">
          <div className="wrap">
            <div className="pa-intro">
              <div>
                <h2 id="pa-intro-h" className="sx-title pa-title">{intro.title}</h2>
                <p className="lede sx-lede">{intro.lead}</p>
              </div>
              <ul className="pa-questions">
                {intro.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>

            <div className="pa-scope">
              <Eyebrow>{problems.eyebrow}</Eyebrow>
              <h2 className="sx-title pa-title">{problems.title}</h2>
              <ol className="pa-problem-list">
                {problems.items.map(([t, d], i) => (
                  <li key={t}>
                    <span className="pa-num">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{t}</h3>
                      <p>{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Expenditure categories */}
        <section className="sx" id="categories" aria-labelledby="pa-cat-h">
          <div className="wrap">
            <div className="sx-head is-split">
              <div className="sx-head-main">
                <Eyebrow>{categories.eyebrow}</Eyebrow>
                <h2 id="pa-cat-h" className="sx-title pa-title">{categories.title}</h2>
              </div>
              <p className="lede sx-lede">{categories.lead}</p>
            </div>
            <ul className="pa-cat-grid">
              {categories.items.map(([t, d]) => (
                <li key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
            <p className="pa-caption">{categories.caption}</p>
          </div>
        </section>

        {/* Illustrative savings */}
        <section className="pa-savings" id="savings" aria-labelledby="pa-sav-h">
          <div className="wrap pa-savings-grid">
            <div>
              <Eyebrow light>{savings.eyebrow}</Eyebrow>
              <h2 id="pa-sav-h" className="sx-title pa-title">{savings.title}</h2>
              <p className="pa-savings-text">{savings.text}</p>
              <BookButton label={savings.cta} className="btn btn-light" />
            </div>
            <div className="pa-examples">
              {savings.examples.map((e) => (
                <div key={e.title} className="pa-example">
                  <p className="pa-ex-title">{e.title}</p>
                  <p className="pa-ex-input">{e.input}</p>
                  <p className="pa-ex-result">
                    {e.result}
                    <span>{e.label}</span>
                  </p>
                </div>
              ))}
              <p className="pa-ex-note">{savings.note}</p>
            </div>
          </div>
        </section>

        {/* Approach + AI */}
        <section className="sx" id="approach" aria-labelledby="pa-ap-h">
          <div className="wrap">
            <div className="sx-head is-split">
              <div className="sx-head-main">
                <Eyebrow>{approach.eyebrow}</Eyebrow>
                <h2 id="pa-ap-h" className="sx-title pa-title">{approach.title}</h2>
              </div>
              <p className="lede sx-lede">{approach.lead}</p>
            </div>
            <ol className="pa-method">
              {approach.steps.map(([t, d], i) => (
                <li key={t}>
                  <span className="pa-dot" aria-hidden="true" />
                  <span className="pa-step">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>

            <div className="pa-ai">
              <div>
                <Eyebrow>{ai.eyebrow}</Eyebrow>
                <h2 className="sx-title pa-title pa-ai-title">{ai.title}</h2>
                <p className="pa-ai-lead">{ai.lead}</p>
                <p className="sx-p">{ai.text}</p>
                <p className="pa-ai-note">{ai.note}</p>
              </div>
              <ol className="pa-flow" aria-label="Process-led examples for AI enablement">
                {ai.flow.map((f, i) => (
                  <li key={f.k} className={i === ai.flow.length - 1 ? "is-active" : undefined}>
                    <span>{f.k}</span>
                    <strong>{f.t}</strong>
                    <p>{f.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="sx" id="deliverables" aria-labelledby="pa-dl-h">
          <div className="wrap pa-deliver">
            <div>
              <Eyebrow>{deliverables.eyebrow}</Eyebrow>
              <h2 id="pa-dl-h" className="sx-title pa-title">{deliverables.title}</h2>
              <p className="lede sx-lede">{deliverables.lead}</p>
              <div className="pa-deliver-card">
                <p>{deliverables.cardText}</p>
                <strong>
                  {deliverables.cardLines.map((l) => (
                    <span key={l}>{l} </span>
                  ))}
                </strong>
              </div>
              <p className="pa-caption">{deliverables.caption}</p>
            </div>
            <ul className="pa-deliver-list">
              {deliverables.items.map(([t, d]) => (
                <li key={t}>
                  <span className="pa-check" aria-hidden="true">
                    <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Confidentiality */}
        <section className="sx is-deep pa-trust-deep" id="confidentiality" aria-labelledby="pa-tr-h">
          <div className="wrap pa-trust">
            <div>
              <Eyebrow light>{trust.eyebrow}</Eyebrow>
              <h2 id="pa-tr-h" className="sx-title pa-title">
                {trust.titleLines.map((l) => (
                  <span key={l} className="pa-line">{l} </span>
                ))}
              </h2>
              <p className="lede sx-lede">{trust.lead}</p>
              <div className="pa-nda">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                <div>
                  <strong>{trust.ndaTitle}</strong>
                  <p>{trust.ndaText}</p>
                </div>
              </div>
            </div>
            <ul className="pa-trust-list">
              {trust.items.map(([t, d]) => (
                <li key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="sx" id="faq" aria-labelledby="pa-fq-h">
          <div className="wrap fq">
            <div className="fq-side">
              <Eyebrow>{faq.eyebrow}</Eyebrow>
              <h2 id="pa-fq-h" className="sx-title pa-title">{faq.title}</h2>
            </div>
            <PaFaq />
          </div>
        </section>

        {/* Final call */}
        <section className="pa-final" id="discovery" aria-labelledby="pa-fn-h">
          <div className="wrap pa-final-grid">
            <div>
              <h2 id="pa-fn-h" className="sx-title pa-title">{final.title}</h2>
              <p className="pa-final-text">{final.text}</p>
            </div>
            <div className="pa-final-action">
              <BookButton label={final.cta} className="btn btn-light" />
              <p>{final.under}</p>
              <p className="pa-small">{final.small}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <SiteMotion />
    </>
  );
}
