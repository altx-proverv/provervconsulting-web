import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <Link href="/" className="wordmark">ProVerv<span style={{ color: "rgba(247,247,244,.6)" }}>Consulting</span></Link>
          <p style={{ marginTop: 12, maxWidth: "46ch" }}>
            AI-powered business operations consulting for B2B service organizations and the public sector. ProVerv Consulting is a trading name of {site.entity}, a
            company registered in India.
          </p>
        </div>
        <div>
          <p style={{ color: "rgba(247,247,244,.88)", fontWeight: 500 }}>Contact</p>
          <p style={{ marginTop: 8 }}><a href={`mailto:${site.email}`}>{site.email}</a></p>
          {site.linkedinCompany && (
            <p>
              <a href={site.linkedinCompany} target="_blank" rel="noopener">ProVerv Consulting on LinkedIn</a>
            </p>
          )}
          <p>
            <a href={site.linkedinFounder} target="_blank" rel="noopener">Hemal Dua on LinkedIn</a>
          </p>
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
