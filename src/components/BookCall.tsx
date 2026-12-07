"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { track } from "@vercel/analytics";
import { costRanges, services, site } from "@/content/site";

type Lead = {
  name: string;
  email: string;
  company: string;
  website: string;
  fn: string;
  challenge: string;
  cost: string;
  fit: boolean;
};

const empty: Lead = { name: "", email: "", company: "", website: "", fn: "", challenge: "", cost: "", fit: false };
const CALENDLY = process.env.NEXT_PUBLIC_CALENDLY_URL || "";

function validate(l: Lead) {
  const e: Partial<Record<keyof Lead, string>> = {};
  if (!l.name.trim()) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email.trim())) e.email = "Enter a valid email address.";
  if (!l.company.trim()) e.company = "Enter your company name.";
  if (!/^(https?:\/\/)?[\w-]+(\.[\w-]+)+.*$/i.test(l.website.trim())) e.website = "Enter your company's website, like acme.com.";
  if (!l.fn) e.fn = "Choose the function you'd like to improve.";
  if (!l.challenge.trim()) e.challenge = "Describe the main challenge in a few words.";
  return e;
}

export default function BookCall() {
  const router = useRouter();
  const [lead, setLead] = useState<Lead>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Lead, string>>>({});
  const [step, setStep] = useState<"form" | "calendar" | "noCalendar" | "notFit">("form");
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [leadId, setLeadId] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const hp = useRef<HTMLInputElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const source = useRef("direct");

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<{ fn: string; challenge: string }>).detail;
      source.current = "services";
      setLead((l) => ({ ...l, fn: d.fn, challenge: l.challenge || d.challenge }));
    };
    window.addEventListener("proverv:prefill", onPrefill);
    return () => window.removeEventListener("proverv:prefill", onPrefill);
  }, []);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (typeof e.data === "object" && e.data?.event === "calendly.event_scheduled") {
        if (leadId) navigator.sendBeacon?.("/api/lead/booked", JSON.stringify({ id: leadId }));
        track("booking_complete");
        router.push("/booked");
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [leadId, router]);

  const set = <K extends keyof Lead>(k: K, v: Lead[K]) => {
    if (!started) {
      setStarted(true);
      track("form_start");
    }
    setLead((l) => ({ ...l, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError("");
    const errs = validate(lead);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setSending(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lead,
          hp: hp.current?.value || "",
          source: source.current,
          utm: {
            source: params.get("utm_source") || "",
            medium: params.get("utm_medium") || "",
            campaign: params.get("utm_campaign") || "",
          },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We couldn't send your details.");
      setLeadId(data.id || null);
      track("form_submit");
      setStep(!lead.fit ? "notFit" : CALENDLY ? "calendar" : "noCalendar");
      card.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setServerError(
        `${err instanceof Error ? err.message : "We couldn't send your details."} Try again, or email us at ${site.email}.`
      );
    } finally {
      setSending(false);
    }
  };

  const calendarSrc = () => {
    const u = new URL(CALENDLY);
    u.searchParams.set("name", lead.name);
    u.searchParams.set("email", lead.email);
    u.searchParams.set("a1", `${lead.company} (${lead.website}). ${lead.fn}: ${lead.challenge}`);
    u.searchParams.set("embed_type", "Inline");
    u.searchParams.set("embed_domain", window.location.hostname);
    u.searchParams.set("hide_gdpr_banner", "1");
    u.searchParams.set("background_color", "ffffff");
    u.searchParams.set("primary_color", "244db6");
    u.searchParams.set("text_color", "15151b");
    return u.toString();
  };

  const field = (k: keyof Lead) => ({
    id: `f-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });
  const err = (k: keyof Lead) => errors[k] && <p id={`e-${k}`} className="err">{errors[k]}</p>;

  return (
    <div className="form-card" ref={card}>
      <ol className="steps" aria-label="Booking steps">
        <li aria-current={step === "form" ? "step" : undefined}>1. Your details</li>
        <li aria-current={step !== "form" ? "step" : undefined}>2. Pick a time</li>
      </ol>

      {step === "form" && (
        <form onSubmit={submit} noValidate>
          <div className="fields">
            <div className="field">
              <label htmlFor="f-name">Full name</label>
              <input {...field("name")} autoComplete="name" value={lead.name} onChange={(e) => set("name", e.target.value)} />
              {err("name")}
            </div>
            <div className="field">
              <label htmlFor="f-email">Business email</label>
              <input {...field("email")} type="email" autoComplete="email" value={lead.email} onChange={(e) => set("email", e.target.value)} />
              {err("email")}
            </div>
            <div className="field">
              <label htmlFor="f-company">Company name</label>
              <input {...field("company")} autoComplete="organization" value={lead.company} onChange={(e) => set("company", e.target.value)} />
              {err("company")}
            </div>
            <div className="field">
              <label htmlFor="f-website">Company website</label>
              <input {...field("website")} inputMode="url" autoComplete="url" placeholder="acme.com" value={lead.website} onChange={(e) => set("website", e.target.value)} />
              {err("website")}
            </div>
            <div className="field">
              <label htmlFor="f-fn">Function to improve</label>
              <select {...field("fn")} value={lead.fn} onChange={(e) => set("fn", e.target.value)}>
                <option value="">Choose one</option>
                {services.map((s) => (
                  <option key={s.id} value={s.name}>{s.name}</option>
                ))}
                <option value="Not sure yet">Not sure yet</option>
              </select>
              {err("fn")}
            </div>
            <div className="field">
              <label htmlFor="f-cost">
                Rough monthly cost of that function <span className="opt">(optional)</span>
              </label>
              <select id="f-cost" value={lead.cost} onChange={(e) => set("cost", e.target.value)}>
                <option value="">Prefer not to say</option>
                {costRanges.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="f-challenge">Main challenge, in a sentence</label>
              <input {...field("challenge")} maxLength={300} placeholder="For example: invoices go out late and collections take 60+ days" value={lead.challenge} onChange={(e) => set("challenge", e.target.value)} />
              {err("challenge")}
            </div>
            <div className="full">
              <label className="check">
                <input type="checkbox" checked={lead.fit} onChange={(e) => set("fit", e.target.checked)} />
                <span>We're a US-registered company that sells services to other businesses.</span>
              </label>
            </div>
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-hp">Leave this empty</label>
            <input id="f-hp" ref={hp} tabIndex={-1} autoComplete="off" />
          </div>
          {serverError && (
            <p role="alert" className="err" style={{ color: "var(--red)", marginTop: 20 }}>{serverError}</p>
          )}
          <div className="form-foot">
            <p className="small" style={{ maxWidth: "44ch" }}>
              We use these details only to prepare for your call. See our <a href="/privacy">privacy policy</a>.
            </p>
            <button type="submit" className="btn" disabled={sending}>
              {sending ? "Sending…" : "Continue to pick a time"}
            </button>
          </div>
        </form>
      )}

      {step === "calendar" && (
        <div>
          <p className="h3">Thanks, {lead.name.split(" ")[0]}. Now pick a time that suits you.</p>
          <p className="small" style={{ marginTop: 4 }}>Calls run Tuesday to Thursday, 11:00 AM to 2:00 PM Eastern.</p>
          <iframe className="calendar-frame" title="Choose a time for your discovery call" src={calendarSrc()} style={{ marginTop: 16 }} />
        </div>
      )}

      {step === "noCalendar" && (
        <div className="status" role="status">
          <p className="h3">Thanks, {lead.name.split(" ")[0]}. We have your details.</p>
          <p className="body" style={{ marginTop: 8 }}>
            We'll email you at {lead.email} within one business day with times for your discovery call.
          </p>
        </div>
      )}

      {step === "notFit" && (
        <div className="status" role="status">
          <p className="h3">Thanks for your interest, {lead.name.split(" ")[0]}.</p>
          <p className="body" style={{ marginTop: 8 }}>
            ProVerv works only with US-registered companies that sell services to other businesses, so we're probably not the right fit
            right now. If we've misread your business, email us at <a href={`mailto:${site.email}`}>{site.email}</a> and we'll take a look.
          </p>
        </div>
      )}
    </div>
  );
}
