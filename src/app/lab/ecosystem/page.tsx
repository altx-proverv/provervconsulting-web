import type { Metadata } from "next";
import BusinessOperationsEcosystem from "@/components/BusinessOperationsEcosystem";

// Standalone review page for the signature motion graphic. Not linked or indexed.
export const metadata: Metadata = {
  title: "Business Operations Engine (preview)",
  robots: { index: false, follow: false },
};

export default function EcosystemPreview() {
  return (
    <main id="main" className="lab">
      <div className="lab-frame lab-frame-wide">
        <BusinessOperationsEcosystem />
      </div>
    </main>
  );
}
