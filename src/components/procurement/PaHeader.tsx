"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import BookButton from "@/components/BookButton";
import { pa } from "@/content/procurementAudit";

// Slim header for the ad landing page: official logo, the page's own sections, one booking button.
export default function PaHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const end = document.getElementById("discovery");
      const nearEnd = end ? end.getBoundingClientRect().top < window.innerHeight : false;
      setShowBar(window.scrollY > 560 && !nearEnd);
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
          <Link href="/" className="wordmark" aria-label="ProVerv Consulting home page">
            <Logo />
          </Link>
          <nav className="pa-nav" aria-label="On this page">
            {pa.nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <BookButton label="Book a free call" className="btn btn-sm" />
        </div>
      </header>
      <div className="mobile-cta pa-mobile-cta" data-show={showBar} aria-hidden={!showBar}>
        <BookButton label="Book your free discovery call" className="btn" tabIndex={showBar ? 0 : -1} />
      </div>
    </>
  );
}
