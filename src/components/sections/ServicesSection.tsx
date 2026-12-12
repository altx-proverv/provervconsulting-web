import Services from "@/components/Services";

export default function ServicesSection() {
  return (
    <section id="services" className="section" aria-labelledby="services-h">
      <div className="wrap">
        <div className="split" style={{ marginBottom: 56 }}>
          <h2 id="services-h" className="h2">Functions we advise on.</h2>
          <p className="lede" style={{ alignSelf: "end" }}>
            Each engagement focuses on one function or workflow at a time: the one you prioritize, or the one the Audit
            identifies.
          </p>
        </div>
        <Services />
      </div>
    </section>
  );
}
