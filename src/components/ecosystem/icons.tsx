// Custom line icons, one per consulting area. Drawn on a 24-unit grid, stroke only.
import type { ReactNode } from "react";

const gear = (() => {
  const teeth = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const x1 = 12 + 6.6 * Math.cos(a);
    const y1 = 12 + 6.6 * Math.sin(a);
    const x2 = 12 + 9.2 * Math.cos(a);
    const y2 = 12 + 9.2 * Math.sin(a);
    return `M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`;
  }).join("");
  return teeth;
})();

export const ICONS: Record<string, ReactNode> = {
  // Sales: rising pipeline trend
  sales: (
    <>
      <path d="M3 18.5h18" />
      <path d="M4 15l5-5 4 3.5L20 6" />
      <path d="M15 6h5v5" />
    </>
  ),
  // Procurement: supply crate
  procurement: (
    <>
      <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z" />
      <path d="M3 7.5 12 12l9-4.5" />
      <path d="M12 12v9" />
      <path d="M7.5 5.2l9 4.5" />
    </>
  ),
  // Customer success: headset
  "customer-success": (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="13" width="4" height="6" rx="1.6" />
      <rect x="17" y="13" width="4" height="6" rx="1.6" />
      <path d="M19 19c0 1.7-1.8 3-4 3h-2.5" />
    </>
  ),
  // Finance: stacked coins
  finance: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
      <path d="M5 10v4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-4" />
      <path d="M5 14v4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-4" />
    </>
  ),
  // HR & recruitment: people
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17.2" cy="9" r="2.4" />
      <path d="M16.5 14.1c2.6.4 4.5 2.8 4.5 5.9" />
    </>
  ),
  // Executive reporting: presentation board with bars
  reporting: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="1.6" />
      <path d="M8 13v-3M12 13V7.5M16 13v-5" />
      <path d="M12 16v4M8.5 20h7" />
    </>
  ),
  // Service delivery: gear
  delivery: (
    <>
      <circle cx="12" cy="12" r="6.6" />
      <circle cx="12" cy="12" r="2.4" />
      <path d={gear} />
    </>
  ),
  // Marketing: megaphone
  marketing: (
    <>
      <path d="M3 10v4h4l9 4.5V5.5L7 10z" />
      <path d="M19 9a4 4 0 0 1 0 6" />
      <path d="M7 14l1.4 5h2.6l-.9-4.4" />
    </>
  ),
  // Contract lifecycle: document with signature
  contracts: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
      <path d="M9 10.5h6M9 13.5h6" />
      <path d="M9 18c.9-1.4 1.8-1.4 2.3 0s1.5 1.3 3.2-.6" />
    </>
  ),
  // Research & data: database with magnifier
  data: (
    <>
      <ellipse cx="10" cy="5.5" rx="6.5" ry="2.5" />
      <path d="M3.5 5.5v11c0 1.4 2.9 2.5 6.5 2.5" />
      <path d="M16.5 5.5v4" />
      <path d="M3.5 11c0 1.4 2.9 2.5 6.5 2.5" />
      <circle cx="17" cy="16" r="3" />
      <path d="M19.2 18.2l2.3 2.3" />
    </>
  ),
};

// Icons for the operational drags, method stages, lenses and sectors.
export const MORE_ICONS: Record<string, ReactNode> = {
  manual: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2.5" />
      <path d="M9.5 2.5h5" />
    </>
  ),
  fragmentation: (
    <>
      <path d="M9.5 14.5 7 17a3.5 3.5 0 0 1-5-5l2.5-2.5" />
      <path d="M14.5 9.5 17 7a3.5 3.5 0 0 1 5 5l-2.5 2.5" />
      <path d="M8 3.5 9 6M3.5 8 6 9M16 20.5 15 18M20.5 16 18 15" />
    </>
  ),
  duplication: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="2" />
      <path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2" />
      <path d="M11 13h6M11 16.5h4" />
    </>
  ),
  handoff: (
    <>
      <path d="M3 8h14l-3-3" />
      <path d="M21 16H7l3 3" />
    </>
  ),
  visibility: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M4 20 20 4" />
    </>
  ),
  audit: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
      <path d="M7.5 10.5h6M10.5 7.5v6" />
    </>
  ),
  diagnose: (
    <>
      <path d="M3 12h4l2.5-6 4 12 2.5-6h5" />
    </>
  ),
  design: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
      <path d="M13 13h4M13 16.5h2.5" />
    </>
  ),
  advise: (
    <>
      <path d="M4 5h16v10H9l-5 4z" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  check: (
    <>
      <path d="M4 12.5 9.5 18 20 6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  // sectors
  professional: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </>
  ),
  it: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="1.6" />
      <path d="M8 20h8M12 16v4" />
      <path d="m9 8-2 2 2 2M15 8l2 2-2 2" />
    </>
  ),
  bpo: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="13" width="4" height="6" rx="1.6" />
      <rect x="17" y="13" width="4" height="6" rx="1.6" />
    </>
  ),
  agency: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" />
      <circle cx="7.5" cy="11" r="1.2" />
      <circle cx="10.5" cy="7" r="1.2" />
      <circle cx="15" cy="7.5" r="1.2" />
    </>
  ),
  logistics: (
    <>
      <path d="M2 6h12v10H2z" />
      <path d="M14 9h4l3 3v4h-7" />
      <circle cx="6" cy="17.5" r="2" />
      <circle cx="17" cy="17.5" r="2" />
    </>
  ),
  public: (
    <>
      <path d="M3 21h18M4 10h16M12 3 3.5 8h17z" />
      <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
    </>
  ),
};
