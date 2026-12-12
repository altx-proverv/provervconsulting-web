import Method from "@/components/Method";

export default function MethodSection() {
  return (
    <section id="method" className="section" aria-labelledby="method-h">
      <div className="wrap">
        <div className="split">
          <h2 id="method-h" className="h2">Four stages. You decide how far to go.</h2>
          <p className="lede" style={{ alignSelf: "end" }}>
            Our service is the Business Operations Audit, delivered in four stages. The first stage is always the first paid
            engagement, each stage ends with a written deliverable, and you choose whether to continue.
          </p>
        </div>
        <Method />
        <p className="note small" style={{ marginTop: 40 }}>
          Implementation is your team&apos;s responsibility. We design the solution and advise you through it; we don&apos;t take over
          your day-to-day operations.
        </p>
      </div>
    </section>
  );
}
