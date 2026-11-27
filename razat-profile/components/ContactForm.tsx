"use client";

// ContactForm.tsx: name / email / message form that sends straight to your inbox
//
// How it sends:
// - With NEXT_PUBLIC_WEB3FORMS_KEY set (free key from web3forms.com): sends in the background
//   and shows "Message sent". Add the key in .env.local and in Vercel > Settings > Environment Variables
// - Without the key: opens the visitor's email app with the message already filled in
import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa6";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Hidden "botcheck" box: real people never tick it, spam bots do
    if (data.get("botcheck")) return;

    const name = String(data.get("name"));
    const from = String(data.get("email"));
    const message = String(data.get("message"));

    // No key yet: fall back to the visitor's email app
    if (!ACCESS_KEY) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${name}`,
          from_name: "Portfolio website",
          name,
          email: from,
          message,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="card flex flex-col items-start p-6" role="status">
        <p className="status-pill">Message sent</p>
        <p className="mt-3 text-base">
          Thanks for reaching out. I&apos;ll get back to you soon.
        </p>
        <button
          type="button"
          className="resume-btn mt-5"
          onClick={() => setStatus("idle")}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-5 sm:p-6">
      {/* Spam trap: hidden from people, visible to bots */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Name</span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className="field"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="field-label">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="block">
        <span className="field-label">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="Hi Razat, ..."
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="resume-btn disabled:opacity-60"
          disabled={status === "sending"}
        >
          {/* Inner span keeps the icon and text on one line */}
          <span className="inline-flex items-center gap-2">
            <FaPaperPlane className="h-3.5 w-3.5" />
            {status === "sending" ? "Sending..." : "Send message"}
          </span>
        </button>
        {status === "error" && (
          <p className="text-sm" role="alert">
            Something went wrong. Please email me at{" "}
            <a href={`mailto:${email}`} className="accent underline">
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
