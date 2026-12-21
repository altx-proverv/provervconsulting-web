import type { Metadata } from "next";
import EcosystemDiagramV1 from "@/components/EcosystemDiagramV1";

// Previous version, kept for side-by-side comparison.
export const metadata: Metadata = {
  title: "Ecosystem v1 (comparison)",
  robots: { index: false, follow: false },
};

export default function EcosystemV1() {
  return (
    <main id="main" className="lab">
      <div className="lab-frame">
        <EcosystemDiagramV1 />
      </div>
    </main>
  );
}
