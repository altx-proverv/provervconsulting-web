// Geometry for the Business Operations Intelligence Engine.
// A 2.5D isometric scene: everything sits on a ground plane viewed from above at ~30°.

export const VB = { x: 0, y: 30, w: 1000, h: 670 };
export const CX = 500;
export const CY = 372; // centre of the module ring on the ground plane
export const ISO = 0.577; // vertical squash of a ground-plane circle (tan 30°)

// Module ring: an ellipse on the ground plane (slightly less flat than true iso, for label room).
export const RING = { rx: 362, ry: 228 };

// Module (tile) dimensions: top face is a rounded diamond, with a white slab and a blue base below it.
export const TILE = { w: 54, h: 31, slab: 12, base: 7, r: 9 };

// Hub platform: three stacked slabs and a crystal core.
export const HUB = {
  ground: 404, // y of the base slab's top face centre
  slabs: [
    { w: 150, depth: 20, tone: "base" },
    { w: 118, depth: 13, tone: "mid" },
    { w: 86, depth: 10, tone: "glass" },
  ] as const,
  step: 15, // vertical step between slab top faces
  crystal: { r: 50, height: 92, apex: 60 },
};

export type Point = { x: number; y: number };

/** Rounded diamond (isometric square) centred on 0,0 with half-width w and half-height h. */
export function diamondPath(w: number, h: number, r: number, dy = 0): string {
  const pts: Point[] = [
    { x: 0, y: -h + dy },
    { x: w, y: dy },
    { x: 0, y: h + dy },
    { x: -w, y: dy },
  ];
  const len = Math.hypot(w, h);
  const k = Math.min(r / len, 0.45);
  let d = "";
  for (let i = 0; i < 4; i++) {
    const p = pts[i];
    const prev = pts[(i + 3) % 4];
    const next = pts[(i + 1) % 4];
    const a = { x: p.x + (prev.x - p.x) * k, y: p.y + (prev.y - p.y) * k };
    const b = { x: p.x + (next.x - p.x) * k, y: p.y + (next.y - p.y) * k };
    d += `${i === 0 ? "M" : "L"}${a.x.toFixed(1)},${a.y.toFixed(1)} Q${p.x.toFixed(1)},${p.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)} `;
  }
  return d + "Z";
}

/** Side silhouette of an extruded rounded diamond: the lower half shifted down by depth, joined to the top. */
export function extrusionPath(w: number, h: number, r: number, depth: number): string {
  return `${diamondPath(w, h, r, depth)} M${-w},0 L${w},0 L${w},${depth} L${-w},${depth} Z`;
}

/** Point on a ground-plane ellipse. */
export function onRing(rx: number, ry: number, deg: number, cx = CX, cy = CY): Point {
  const a = (deg * Math.PI) / 180;
  return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) };
}

/** Ellipse arc path from deg a0 to a1 (clockwise in screen space). */
export function arcPath(rx: number, ry: number, a0: number, a1: number, cx = CX, cy = CY): string {
  const p0 = onRing(rx, ry, a0, cx, cy);
  const p1 = onRing(rx, ry, a1, cx, cy);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${p0.x.toFixed(1)},${p0.y.toFixed(1)} A${rx},${ry} 0 ${large} 1 ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
}

/** Full ellipse as a path (so it can carry dash animation). */
export function ellipsePath(rx: number, ry: number, cx = CX, cy = CY): string {
  return `M${cx - rx},${cy} A${rx},${ry} 0 1 1 ${cx + rx},${cy} A${rx},${ry} 0 1 1 ${cx - rx},${cy}`;
}

/** A data stream from a module to the hub: a gentle S-curve on the ground plane. */
export function streamPath(from: Point, to: Point, bend: number): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const nx = -dy;
  const ny = dx;
  const c1 = { x: from.x + dx * 0.38 + nx * bend, y: from.y + dy * 0.38 + ny * bend };
  const c2 = { x: from.x + dx * 0.72 - nx * bend * 0.6, y: from.y + dy * 0.72 - ny * bend * 0.6 };
  return `M${from.x.toFixed(1)},${from.y.toFixed(1)} C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${to.x.toFixed(1)},${to.y.toFixed(1)}`;
}

/** Hexagonal crystal (prism with a pyramid top) seen from above at iso angle. Returns visible faces. */
export function crystalFaces(cx: number, baseY: number, r: number, height: number, apex: number) {
  const ring = (y: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = ((i * 60 + 30) * Math.PI) / 180;
      return { x: cx + r * Math.cos(a), y: y + r * Math.sin(a) * ISO };
    });
  const bottom = ring(baseY);
  const top = ring(baseY - height);
  const tip = { x: cx, y: baseY - height - apex };
  const poly = (ps: Point[]) => ps.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  // Visible side faces are those whose outward normal faces the viewer (lower half: indices 5→0→1→2).
  const sides = [5, 0, 1, 2].map((i) => {
    const j = (i + 1) % 6;
    return { key: `s${i}`, points: poly([top[i], top[j], bottom[j], bottom[i]]), i };
  });
  // Pyramid cap: all six facets, back ones drawn first.
  const caps = [3, 4, 2, 5, 1, 0].map((i) => {
    const j = (i + 1) % 6;
    return { key: `c${i}`, points: poly([top[i], top[j], tip]), i };
  });
  return { sides, caps, tip, topRing: top, bottomRing: bottom };
}
