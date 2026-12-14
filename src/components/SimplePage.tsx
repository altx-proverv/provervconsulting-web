import Link from "next/link";
import Footer from "./Footer";
import Logo from "@/components/Logo";

export default function SimplePage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="site-header">
        <div className="wrap bar">
          <Link href="/" className="wordmark"><Logo /></Link>
          <Link href="/#book" className="btn btn-sm">Book a free call</Link>
        </div>
      </header>
      <main id="main" className="wrap prose-page">{children}</main>
      <Footer />
    </>
  );
}
