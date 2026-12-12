import Link from "next/link";
import SimplePage from "@/components/SimplePage";

export default function NotFound() {
  return (
    <SimplePage>
      <h1>This page doesn&apos;t exist.</h1>
      <p className="lede">The link may be out of date. Everything about ProVerv Consulting is on the home page.</p>
      <p style={{ marginTop: 32 }}><Link href="/" className="btn">Go to the home page</Link></p>
    </SimplePage>
  );
}
