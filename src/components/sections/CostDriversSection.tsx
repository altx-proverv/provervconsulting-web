import { drivers } from "@/content/site";

export default function CostDriversSection() {
  return (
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
  );
}
