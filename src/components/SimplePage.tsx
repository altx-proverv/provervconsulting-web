import Footer from "./Footer";

export default function SimplePage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="site-header">
        <div className="wrap bar">
          <a href="/" className="wordmark">ProVerv<span>Consulting</span></a>
          <a href="/#book" className="btn btn-sm">Book a free call</a>
        </div>
      </header>
      <main id="main" className="wrap prose-page">{children}</main>
      <Footer />
    </>
  );
}
