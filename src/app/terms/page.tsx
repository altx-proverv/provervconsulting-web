import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Terms of use | ProVerv Consulting", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <SimplePage>
      <h1>Terms of use</h1>
      <p className="small">Effective date: December 8, 2026</p>
      <h2>Who we are</h2>
      <p>This website is operated by {site.entity}, a company registered in India, trading as ProVerv Consulting. Any consulting engagement is contracted with this company under a separate written agreement.</p>
      <h2>Information on this site</h2>
      <p>Content on this site describes our services in general terms. It is not professional, legal, tax or financial advice, and it is not an offer. Any savings or improvements discussed are possible opportunities, not guaranteed results. Actual results depend on the business function, its starting point, the agreed scope and how recommendations are implemented.</p>
      <h2>Discovery calls</h2>
      <p>Discovery calls are free and create no obligation for either party. We may decline an engagement that falls outside our focus.</p>
      <h2>Confidentiality</h2>
      <p>Please don&apos;t send confidential information through the website form. We sign a confidentiality agreement before receiving sensitive business information.</p>
      <h2>Intellectual property</h2>
      <p>The content and design of this site belong to {site.entity}. You may share links to it, but not copy its content for commercial use without permission.</p>
      <h2>Liability</h2>
      <p>To the extent the law allows, we are not liable for any loss arising from use of this website or reliance on its general content.</p>
      <h2>Third-party services</h2>
      <p>The site uses third-party services, such as Calendly for scheduling. Your use of those services is also governed by their own terms and privacy policies.</p>
      <h2>Changes to these terms</h2>
      <p>We may update these terms from time to time. The current version is always on this page, with its effective date shown above.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </SimplePage>
  );
}
