import { existsSync } from "node:fs";
import path from "node:path";

export default function Portrait({ photo, initials, name, className = "portrait" }: { photo: string; initials: string; name: string; className?: string }) {
  const has = existsSync(path.join(process.cwd(), "public", "team", photo));
  return (
    <div className={className}>
      {has ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/team/${photo}`} alt={`Portrait of ${name}`} loading="lazy" width={800} height={1000} />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  );
}
