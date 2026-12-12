import { caseStudies } from "@/content/site";

export default function CaseStudiesSection() {
  return (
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
  );
}
