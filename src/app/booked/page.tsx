import Link from "next/link";
import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Your call is booked | ProVerv Consulting", robots: { index: false } };

export default function Booked() {
  return (
    <SimplePage>
      <h1>Your call is booked.</h1>
      <p className="lede">A calendar invitation with the video link is on its way to your inbox.</p>
      <h2>Before the call</h2>
      <p>It helps to bring:</p>
      <ul>
        <li>A rough picture of how the function runs today: the people, tools and main steps</li>
        <li>What it costs you, even approximately: headcount, tools and vendors</li>
        <li>The one problem you&apos;d most like to fix</li>
      </ul>
      <p style={{ marginTop: 24 }}>
        Need to change something? Use the link in your calendar invitation, or email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p style={{ marginTop: 40 }}><Link href="/" className="link">Back to the home page</Link></p>
    </SimplePage>
  );
}
