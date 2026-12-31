"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const book = document.getElementById("book");
      const nearBook = book ? book.getBoundingClientRect().top < window.innerHeight : false;
      setShowBar(window.scrollY > 560 && !nearBook);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="wrap bar">
          <a
            href="/"
            className="wordmark"
            aria-label="ProVerv Consulting, back to top"
            onClick={(e) => {
              // Scroll to the top in place and keep the address clean (no "#top").
              e.preventDefault();
              const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
              if (lenis) lenis.scrollTo(0);
              else window.scrollTo({ top: 0, behavior: "smooth" });
              if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
            }}
          >
            <Logo />
          </a>
          <nav className="nav" aria-label="Main">
            <a href="#approach">Approach</a>
            <a href="#method">Methodology</a>
            <a href="#services">Consulting areas</a>
            <a href="#sectors">Who we serve</a>
            <a href="#faq">FAQ</a>
            <a href="#book" className="btn btn-sm">Book a free call</a>
          </nav>
          <a href="#book" className="btn btn-sm nav-short">Book a call</a>
        </div>
      </header>
      <div className="mobile-cta" data-show={showBar} aria-hidden={!showBar}>
        <a href="#book" className="btn" tabIndex={showBar ? 0 : -1}>Book a free discovery call</a>
      </div>
    </>
  );
}
