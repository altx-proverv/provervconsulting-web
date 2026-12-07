import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <a href="/" className="wordmark">ProVerv<span style={{ color: "rgba(247,247,244,.6)" }}>Consulting</span></a>
          <p style={{ marginTop: 12, maxWidth: "46ch" }}>
            Business operations consulting for US B2B service companies. ProVerv Consulting is a trading name of {site.entity}, a
            company registered in India.
          </p>
        </div>
        <div>
          <p style={{ color: "rgba(247,247,244,.88)", fontWeight: 500 }}>Contact</p>
          <p style={{ marginTop: 8 }}><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>Calls Tue to Thu, 11 AM to 2 PM ET</p>
        </div>
        <div>
          <p style={{ color: "rgba(247,247,244,.88)", fontWeight: 500 }}>Legal</p>
          <p style={{ marginTop: 8 }}><a href="/privacy">Privacy policy</a></p>
          <p><a href="/terms">Terms of use</a></p>
          <p style={{ marginTop: 16 }}>© 2026 {site.entity}</p>
        </div>
      </div>
    </footer>
  );
}
