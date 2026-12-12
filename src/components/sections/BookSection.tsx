import BookButton from "@/components/BookButton";
import { site } from "@/content/site";

export default function BookSection() {
  return (
    <section id="book" className="section book" aria-labelledby="book-h">
      <div className="wrap">
        <h2 id="book-h" className="h2">Let&apos;s find out where your business is spending more than it should.</h2>
        <p className="lede" style={{ marginTop: 24 }}>
          A free discovery call. Tell us about one function or workflow, and we&apos;ll tell you honestly whether a Business
          Operations Audit would pay off.
        </p>
        <div className="book-cta">
          <BookButton />
          <p className="small">
            Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
