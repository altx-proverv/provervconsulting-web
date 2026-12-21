type Props = { id: string; num: string; eyebrow: string; title: string; lede?: string; center?: boolean; split?: boolean };

// Shared section header: numbered eyebrow, editorial serif title, short lede.
export default function SectionHead({ id, num, eyebrow, title, lede, center, split }: Props) {
  return (
    <div className={`sx-head${center ? " is-center" : ""}${split ? " is-split" : ""}`}>
      <div className="sx-head-main">
      <p className="sx-eyebrow">
        {num && <span>{num}</span>}
        {eyebrow}
      </p>
      <h2 id={id} className="sx-title">
        {title}
      </h2>
      </div>
      {lede && <p className="sx-lede lede">{lede}</p>}
    </div>
  );
}
