import BookButton from "@/components/BookButton";
import { progression, site } from "@/content/site";

export default function BookSection() {
  return (
    <section id="book" className="bk" aria-labelledby="bk-h">
      <div className="bk-bg" aria-hidden="true">
        <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              className="bk-line"
              style={{ animationDelay: `${-i * 1.3}s`, opacity: 0.18 + (i % 3) * 0.08 }}
              d={`M-40 ${120 + i * 70} C 360 ${60 + i * 80}, 760 ${200 + i * 50}, 1480 ${110 + i * 72}`}
            />
          ))}
        </svg>
      </div>
      <div className="wrap bk-in">
        <div className="bk-copy">
          <p className="sx-eyebrow is-light">
            <span>10</span>Start the conversation
          </p>
          <h2 id="bk-h" className="bk-title">
            Let&apos;s find out where your business is spending more than it should.
          </h2>
          <div className="bk-actions">
            <BookButton label="Book a Free Discovery Call" className="btn btn-light" />
            <a href={`mailto:${site.email}`} className="bk-mail">
              {site.email}
            </a>
          </div>
        </div>
        <div className="bk-flow">
          <p className="sx-k is-light">How engagements move forward</p>
          <ol role="list">
            {progression.map((p) => (
              <li key={p.num}>
                <span className="bk-n">{p.num}</span>
                <div>
                  <p className="bk-name">{p.name}</p>
                  <p className="bk-text">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
