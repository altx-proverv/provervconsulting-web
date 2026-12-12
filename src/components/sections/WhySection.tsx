import { auditOutline, reasons } from "@/content/site";

export default function WhySection() {
  return (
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
  );
}
