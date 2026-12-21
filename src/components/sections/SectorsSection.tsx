"use client";

import { useEffect, useRef } from "react";
import { sectors, outOfScope } from "@/content/site";
import { MORE_ICONS } from "@/components/ecosystem/icons";
import SectionHead from "./SectionHead";

const SECTOR_ICONS = ["professional", "it", "bpo", "agency", "logistics", "public"];

// An abstract dot globe with connection arcs. No places are marked: it signals global reach,
// not offices or local presence.
function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const N = 1100;
    const pts: [number, number, number][] = [];
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      pts.push([Math.cos(g * i) * r, y, Math.sin(g * i) * r]);
    }
    const pick = [
      [120, 640], [300, 860], [470, 980], [60, 520], [720, 210], [910, 380], [560, 150],
    ].map(([a, b]) => [pts[a], pts[b]] as const);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    const t0 = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tilt = 0.32;

    const project = (p: readonly number[], rot: number, R: number) => {
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const x = p[0] * cr + p[2] * sr;
      let z = -p[0] * sr + p[2] * cr;
      let y = p[1];
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      const y2 = y * ct - z * st;
      z = y * st + z * ct;
      y = y2;
      return { x: w / 2 + x * R, y: h / 2 + y * R, z };
    };
    const slerp = (a: readonly number[], b: readonly number[], t: number, lift: number) => {
      const d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
      const s = Math.sin(d) || 1;
      const k1 = Math.sin((1 - t) * d) / s;
      const k2 = Math.sin(t * d) / s;
      const m = 1 + lift * Math.sin(Math.PI * t);
      return [(a[0] * k1 + b[0] * k2) * m, (a[1] * k1 + b[1] * k2) * m, (a[2] * k1 + b[2] * k2) * m];
    };

    const draw = (time: number) => {
      const R = Math.min(w, h) * 0.42;
      const rot = time * 0.00011;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const grd = ctx.createRadialGradient(w / 2 - R * 0.3, h / 2 - R * 0.35, R * 0.1, w / 2, h / 2, R * 1.15);
      grd.addColorStop(0, "rgba(36,77,182,0.10)");
      grd.addColorStop(1, "rgba(36,77,182,0)");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, R * 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(36,77,182,0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, R, 0, Math.PI * 2);
      ctx.stroke();
      for (const p of pts) {
        const q = project(p, rot, R);
        if (q.z < -0.05) continue;
        ctx.fillStyle = `rgba(36,77,182,${(0.15 + q.z * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 1.1 + q.z * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      pick.forEach(([a, b], i) => {
        const seg = 40;
        ctx.beginPath();
        let vis = false;
        for (let s = 0; s <= seg; s++) {
          const q = project(slerp(a, b, s / seg, 0.22), rot, R);
          if (q.z > 0.02) {
            if (!vis) ctx.moveTo(q.x, q.y);
            else ctx.lineTo(q.x, q.y);
            vis = true;
          } else vis = false;
        }
        ctx.strokeStyle = "rgba(36,77,182,0.45)";
        ctx.lineWidth = 1.3;
        ctx.stroke();
        const t = (((time * 0.00035 + i * 0.37) % 1) + 1) % 1;
        const q = project(slerp(a, b, t, 0.22), rot, R);
        if (q.z > 0.02) {
          const gl = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, 11);
          gl.addColorStop(0, "rgba(36,77,182,0.55)");
          gl.addColorStop(1, "rgba(36,77,182,0)");
          ctx.fillStyle = gl;
          ctx.beginPath();
          ctx.arc(q.x, q.y, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(q.x, q.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(36,77,182,0.8)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        [a, b].forEach((e) => {
          const qe = project(e, rot, R);
          if (qe.z > 0) {
            ctx.fillStyle = "#244db6";
            ctx.beginPath();
            ctx.arc(qe.x, qe.y, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      });
    };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      if (reduce) draw(0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    const loop = (now: number) => {
      draw(now - t0);
      if (running) raf = requestAnimationFrame(loop);
    };
    if (!reduce) raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => {
      if (reduce) return;
      if (e.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!e.isIntersecting) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(cv);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="gl-canvas" aria-hidden="true" />;
}

export default function SectorsSection() {
  return (
    <section id="sectors" className="sx is-wash" aria-labelledby="se-h">
      <div className="wrap se">
        <div className="se-copy">
          <SectionHead
            id="se-h"
            num="07"
            eyebrow="Who we serve"
            title="B2B services and the public sector, globally."
            lede="We work with service-based organizations and public institutions wherever they operate."
          />
          <ul className="se-list" role="list">
            {sectors.map((s, i) => (
              <li key={s}>
                <span className="se-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{MORE_ICONS[SECTOR_ICONS[i]]}</svg>
                </span>
                {s}
              </li>
            ))}
          </ul>
          <div className="se-out">
            <p className="sx-k">Outside our scope</p>
            <ul className="se-out-list" role="list">
              {outOfScope.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="se-globe">
          <Globe />
        </div>
      </div>
    </section>
  );
}
