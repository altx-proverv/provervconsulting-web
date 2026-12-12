import { problems } from "@/content/site";

export default function ProblemSection() {
  return (
    <section className="section" aria-labelledby="problem-h">
      <div className="wrap split">
        <div>
          <h2 id="problem-h" className="h2">Growth adds cost faster than it adds clarity.</h2>
          <p className="body" style={{ marginTop: 24 }}>
            Organizations rarely overspend in one obvious place. Cost builds up in the gaps between people, tools and teams, and
            it hides inside work that looks normal.
          </p>
        </div>
        <ul className="rule-list symptoms">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
