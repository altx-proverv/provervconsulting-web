"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Site-wide motion: smooth scrolling, scroll-driven reveals and hero parallax.
// Content is fully rendered in HTML first; motion only enhances it, and is skipped for reduced motion.
const STAGGER_GROUPS = [
  "main .dg-list li",
  "main .ap-pillar",
  "main .au-tab",
  "main .sv-tab",
  "main .se-list li",
  "main .se-out-list li",
  "main .wy-card",
  "main .wy-own",
  "main .cs-item",
  "main .fq-item",
  "main .bk-flow li",
  "main .mt-all > li",
  "main .mt-terms",
  "main .pa-problem-list li",
  "main .pa-cat-grid li",
  "main .pa-method li",
  "main .pa-deliver-list li",
  "main .pa-trust-list li",
  "main .pa-example",
];

export default function SiteMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Section headings rise line by line from behind a mask.
      gsap.utils.toArray<HTMLElement>("main section:not(#top) h2").forEach((h) => {
        SplitText.create(h, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.05,
              ease: "power4.out",
              stagger: 0.09,
              scrollTrigger: { trigger: h, start: "top 86%", once: true },
            }),
        });
      });

      // Supporting copy drifts in slightly after its heading.
      gsap.utils.toArray<HTMLElement>("main section:not(#top) .lede").forEach((el) => {
        gsap.from(el, { y: 24, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });

      // Lists and cards arrive in sequence as they enter the screen.
      STAGGER_GROUPS.forEach((sel) => {
        const items = gsap.utils.toArray<HTMLElement>(sel);
        if (!items.length) return;
        gsap.set(items, { y: 32, autoAlpha: 0 });
        ScrollTrigger.batch(items, {
          start: "top 97%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
        });
      });

      // Hero: copy and engine separate in depth as you scroll away.
      if (document.querySelector(".eh")) {
        const st = { trigger: ".eh", start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(".eh-copy", { yPercent: -22, autoAlpha: 0.15, ease: "none", scrollTrigger: st });
        gsap.to(".eh-visual", { yPercent: 10, scale: 0.94, ease: "none", scrollTrigger: { ...st } });
      }
    });

    // Fonts change line breaks; recalculate once they are ready.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // Interactive sections (explorer, FAQ) change the page height; keep trigger positions in step.
    let t = 0;
    let lastH = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      const hNow = document.body.scrollHeight;
      if (Math.abs(hNow - lastH) < 2) return;
      lastH = hNow;
      window.clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.querySelector("main")!);

    return () => {
      ro.disconnect();
      window.clearTimeout(t);
      ctx.revert();
      gsap.ticker.remove(tick);
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
      lenis.destroy();
    };
  }, []);

  return null;
}
