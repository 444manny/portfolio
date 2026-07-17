import { useState } from "react";
import { api } from "../api.js";
import Section from "./Section.jsx";

export default function Contact({ profile }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setState("sending");
    setErrorMsg("");
    try {
      await api.postContact(form);
      setState("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setState("error");
      setErrorMsg(err.message || "Something went wrong.");
    }
  }

  return (
    <Section id="contact" index={5} title="Contact">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-sm leading-relaxed text-muted">
            Send a message directly — it's stored through the same API and
            database that powers the rest of this site. Prefer email or
            LinkedIn? Use the links below.
          </p>
          <div className="mt-5 space-y-2 font-mono text-sm">
            {profile?.email && (
              <p>
                <span className="text-muted">email:</span>{" "}
                <a href={`mailto:${profile.email}`} className="text-amber hover:underline">
                  {profile.email}
                </a>
              </p>
            )}
            {profile?.phone && (
              <p>
                <span className="text-muted">phone:</span> {profile.phone}
              </p>
            )}
            {profile?.linkedin_url && (
              <p>
                <span className="text-muted">linkedin:</span>{" "}
                <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="text-amber hover:underline">
                  view profile
                </a>
              </p>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-lg border border-border bg-surface p-6">
          <div className="mb-4">
            <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-muted">
              name
            </label>
            <input
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="focus-ring w-full rounded-md border border-border bg-base px-3 py-2 text-sm text-ink"
              placeholder="Jane Recruiter"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-muted">
              email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="focus-ring w-full rounded-md border border-border bg-base px-3 py-2 text-sm text-ink"
              placeholder="jane@company.com"
            />
          </div>
          <div className="mb-5">
            <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-muted">
              message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="focus-ring w-full resize-none rounded-md border border-border bg-base px-3 py-2 text-sm text-ink"
              placeholder="Let's talk about..."
            />
          </div>

          <button
            type="submit"
            disabled={state === "sending"}
            className="focus-ring w-full rounded-md bg-amber px-4 py-2.5 font-mono text-sm font-medium text-base transition-opacity disabled:opacity-60"
          >
            {state === "sending" ? "sending..." : "POST /contact"}
          </button>

          <div className="mt-3 min-h-[1.5rem] font-mono text-xs">
            {state === "sent" && (
              <p className="text-mint">201 Created — message received. Thanks, I'll reply soon.</p>
            )}
            {state === "error" && <p className="text-[#FF6B6B]">error — {errorMsg}</p>}
          </div>
        </form>
      </div>
    </Section>
  );
}