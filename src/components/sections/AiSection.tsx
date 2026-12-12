import { aiStages, peopleDo } from "@/content/site";

export default function AiSection() {
  return (
    <section className="section" aria-labelledby="ai-h">
      <div className="wrap">
        <div className="split">
          <h2 id="ai-h" className="h2">How AI supports the work.</h2>
          <p className="lede" style={{ alignSelf: "end" }}>
            AI makes every stage of our consulting faster and better evidenced. People who have run operations decide what it
            means. We fix the process before we automate it, because automating a broken process only makes it fail faster.
          </p>
        </div>
        <div className="ai-stages">
          {aiStages.map((a) => (
            <div key={a.name}>
              <h3 className="h3">{a.name}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
        <div className="pane is-human" style={{ marginTop: 32 }}>
          <h3 className="h3">What our people do</h3>
          <ul>
            {peopleDo.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
