import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy policy | ProVerv Consulting", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <SimplePage>
      <h1>Privacy policy</h1>
      <p className="small">Effective date: December 8, 2026</p>
      <p style={{ marginTop: 24 }}>
        This policy explains how {site.entity} (&ldquo;ProVerv Consulting&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses and
        shares personal information through provervconsulting.com (the &ldquo;site&rdquo;). It applies to visitors in the United States,
        including California residents.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you give us</strong> when you request a discovery call: your name, business email address, company name and
          website, the business function and challenge you describe, and, if you choose to share it, a rough cost range.
        </li>
        <li>
          <strong>Booking details</strong> you enter in our scheduling tool, Calendly, such as your chosen call time and any notes.
        </li>
        <li>
          <strong>Usage statistics</strong> such as pages viewed, buttons clicked, browser type and approximate country. We collect these
          without cookies and they don&apos;t identify you personally.
        </li>
        <li>
          <strong>Emails you send us</strong> and our replies.
        </li>
      </ul>

      <h2>How we use it</h2>
      <p>
        We use this information to arrange, prepare for and hold your discovery call; to reply to your messages; to send a single reminder
        if you start booking but don&apos;t choose a time; to keep the site secure and working; and to understand, in aggregate, how the site
        is used. We don&apos;t sell or rent personal information, we don&apos;t share it for advertising, and we don&apos;t add you to
        marketing lists.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We share personal information only with service providers that run the site for us, under their own data-protection terms: Vercel
        (hosting and usage statistics), Supabase (form storage), Resend (email delivery) and Calendly (scheduling). We may also disclose
        information if the law requires it, or to protect our rights or the safety of others. Your information may be processed in the
        United States, India and other countries where we or these providers operate.
      </p>

      <h2>Cookies and tracking by others</h2>
      <p>
        Our own pages don&apos;t use advertising or tracking cookies. When you open the booking calendar, Calendly may set its own cookies,
        as described in Calendly&apos;s privacy policy. We don&apos;t allow other companies to collect information about your activity on
        this site for advertising or to follow you across other websites.
      </p>

      <h2>Do Not Track</h2>
      <p>
        Some browsers send a &ldquo;Do Not Track&rdquo; signal. Because we don&apos;t track visitors across other websites or over time for
        advertising, the site works the same way whether or not that signal is sent.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep inquiry details for up to 24 months after our last contact with you, unless you become a client or ask us to delete them
        sooner.
      </p>

      <h2>How we protect it</h2>
      <p>
        Information is sent over encrypted connections and stored with providers that use industry-standard security. Access is limited to
        the people who need it to respond to you. No method of storage or transmission is completely secure, but we take reasonable steps to
        protect your information.
      </p>

      <h2>Reviewing, correcting or deleting your information</h2>
      <p>
        You can ask to see the personal information we hold about you, or to correct or delete it, by emailing{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. We respond within 30 days. California residents can use the same process.
      </p>

      <h2>Children</h2>
      <p>This site is for businesses. We don&apos;t knowingly collect information from anyone under 16.</p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy, we&apos;ll post the new version on this page and update the effective date above. If a change is
        significant, we&apos;ll also show a notice on the site, or email you if you have an active inquiry with us.
      </p>

      <h2>Contact</h2>
      <p>
        {site.entity}, a company registered in India, trading as ProVerv Consulting. Email:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </SimplePage>
  );
}
