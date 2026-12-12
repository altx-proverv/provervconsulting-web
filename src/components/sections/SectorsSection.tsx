import { outOfScope, sectors } from "@/content/site";

export default function SectorsSection() {
  return (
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
  );
}
