import Portrait from "@/components/Portrait";
import { site, founder } from "@/content/site";
import SectionHead from "./SectionHead";

export default function FounderSection() {
  return (
    <section id="team" className="sx" aria-labelledby="fd-h">
      <div className="wrap">
        <SectionHead id="fd-h" num="" eyebrow="Leadership" title="Led by an Operator." />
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
              Hemal has spent about two decades running and improving operations at global technology companies, across vendor
              strategy, commercial programs and service operations. He founded ProVerv to bring that operating discipline to growing
              service businesses and public sector teams.
            </p>
            <p className="fd-link">
              <a href={site.linkedinFounder} target="_blank" rel="noopener" className="link">
                Hemal Dua on LinkedIn
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
