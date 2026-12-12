"use client";

import { useState } from "react";

// Demo requests post to NEXT_PUBLIC_DEMO_ENDPOINT (e.g. a Formspree URL or an
// API route) once one is configured. Until then the form says so plainly
// instead of pretending to send.
const ENDPOINT = process.env.NEXT_PUBLIC_DEMO_ENDPOINT;

export default function DemoForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "unwired">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ENDPOINT) {
      setState("unwired");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <p className="form-note mt" style={{ color: "var(--fg)" }}>
        Thanks. We&apos;ll be in touch to set up a call.
      </p>
    );
  }

  return (
    <form className="layout demo-form mt" onSubmit={onSubmit}>
      <input name="name" placeholder="Name" required autoComplete="name" aria-label="Name" />
      <input name="email" type="email" placeholder="Work email" required autoComplete="email" aria-label="Work email" />
      <input name="company" placeholder="Firm or owner" autoComplete="organization" aria-label="Firm or owner" />
      <button className="btn btn-red" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Request a demo →"}
      </button>
      {state === "unwired" && <p className="form-note">Demo requests open soon at redlin.io. Check back shortly.</p>}
      {state === "error" && <p className="form-note">Something went wrong. Please try again.</p>}
    </form>
  );
}
