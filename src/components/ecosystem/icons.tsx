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
