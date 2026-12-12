import Portrait from "@/components/Portrait";
import { site, founder, team } from "@/content/site";

export default function FounderSection() {
  return (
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
  );
}
