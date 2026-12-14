import Portrait from "@/components/Portrait";
import { site, founder, team } from "@/content/site";
import SectionHead from "./SectionHead";

export default function FounderSection() {
  return (
    <section id="team" className="sx" aria-labelledby="fd-h">
      <div className="wrap">
        <SectionHead id="fd-h" num="" eyebrow="Leadership" title="The team behind ProVerv." />
        <div className="fd">
          <div className="fd-photo">
            <Portrait photo={founder.photo} initials={founder.initials} name={founder.name} />
          </div>
          <div className="fd-copy">
            <p className="fd-quote">
              &ldquo;Most operating cost isn&apos;t spent on purpose. It accumulates. Our job is to make it visible, then make it
              smaller.&rdquo;
            </p>
            <p className="fd-name">
              <a href={site.linkedinFounder} target="_blank" rel="noopener" className="link">
                {founder.name}
              </a>
              <span>{founder.title}</span>
            </p>
            <p className="sx-p">
              Hemal has spent about two decades running and improving operations, including roles at Google and Amazon, across
              vendor strategy, commercial programs and service operations. He founded ProVerv to bring that operating discipline
              to growing service organizations, at a scope that fits them.
            </p>
          </div>
        </div>
        <ul className="fd-team" role="list">
          {team.map((m) => (
            <li key={m.name}>
              <Portrait photo={m.photo} initials={m.initials} name={m.name} className="portrait portrait-sm" />
              <p className="fd-tn">{m.name}</p>
              <p className="fd-tt">{m.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
