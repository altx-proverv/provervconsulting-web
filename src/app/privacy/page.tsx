import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy policy | ProVerv Consulting", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <SimplePage>
      <h1>Privacy policy</h1>
      <p className="small">Last updated: December 8, 2026. Draft pending legal review.</p>
      <p style={{ marginTop: 24 }}>
        This policy explains how {site.entity} (&ldquo;ProVerv Consulting&rdquo;, &ldquo;we&rdquo;) handles information collected through
        provervconsulting.com.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you enter in the discovery call form: name, business email, company name, website, the function and challenge you describe, and an optional cost range.</li>
        <li>Booking details handled by our scheduling provider, Calendly, when you choose a call time.</li>
        <li>Anonymous, cookie-free usage statistics such as page views and button clicks.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use your details only to prepare for and hold your discovery call, to follow up about it, and to send one reminder if you start booking but don&apos;t pick a time. We don&apos;t sell or rent your information, and we don&apos;t add you to marketing lists.</p>
      <h2>Who processes it</h2>
      <p>We use a small number of service providers to run this site: Vercel (hosting and analytics), Supabase (form storage), Resend (email) and Calendly (scheduling). Your information may be processed in the United States, India and other countries where these providers operate.</p>
      <h2>How long we keep it</h2>
      <p>We keep inquiry details for up to 24 months after our last contact with you, unless you become a client or ask us to delete them sooner.</p>
      <h2>Your choices</h2>
      <p>You can ask us to access, correct or delete your information at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. We respond within 30 days.</p>
      <h2>Contact</h2>
      <p>{site.entity}, registered in India. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </SimplePage>
  );
}
