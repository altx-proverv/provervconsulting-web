import { faqs } from "@/content/site";

export default function FaqSection() {
  return (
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
  );
}
