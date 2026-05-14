"use client";
import { useState } from "react";
import PageLayout from "@/components/PageLayout";

const socials = [
  { label: "Github", handle: "@Pratham-R-Gowda", url: "https://github.com/Pratham-R-Gowda", icon: "⌥" },
  { label: "Linkedin", handle: "pratham-r-gowda", url: "#", icon: "⊞" },
  { label: "Email", handle: "prathamrgowda15@gmail.com", url: "mailto:prathamrgowda15@gmail.com", icon: "✉" },
  { label: "Twitter", handle: "@prathamgowda", url: "#", icon: "◈" },
  { label: "Instagram", handle: "", url: "", icon: "◈"}
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <PageLayout title="Contact Me" prompt="contact">
      <div className="space-y-6 text-sm">

        {/* Socials */}
        <section className="slide-in">
          <div className="text-xs opacity-40 mb-3"># cat ./contact/socials.json</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-green-900 rounded p-3 hover:border-green-600 transition-colors duration-200"
                style={{ background: "rgba(0,255,65,0.02)" }}
              >
                <span className="glow text-lg">{s.icon}</span>
                <div>
                  <div className="glow-soft text-xs font-bold uppercase tracking-wider">{s.label}</div>
                  <div className="text-gray-400 text-xs">{s.handle}</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Message form */}
        <section className="slide-in" style={{ animationDelay: "0.15s" }}>
          <div className="text-xs opacity-40 mb-3"># ./send_message.sh</div>

          {sent ? (
            <div
              className="border border-green-700 rounded p-4 glow-soft"
              style={{ background: "rgba(0,255,65,0.05)" }}
            >
              <div className="text-green-400 font-bold mb-1">✓ Message sent successfully!</div>
              <div className="text-gray-400 text-xs">
                Thanks for reaching out. I&apos;ll get back to you soon.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {[
                { key: "name", label: "name", type: "text", placeholder: "Your name" },
                { key: "email", label: "email", type: "email", placeholder: "example@email.com" },
              ].map((field) => (
                <div key={field.key} className="flex items-center gap-2">
                  <span className="glow-soft text-xs w-16 shrink-0">{field.label}:</span>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    required
                    className="terminal-input border-b border-green-900 focus:border-green-500 pb-1 text-xs transition-colors"
                  />
                </div>
              ))}
              <div className="flex items-start gap-2">
                <span className="glow-soft text-xs w-16 shrink-0 pt-1">message:</span>
                <textarea
                  placeholder="What's on your mind?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={4}
                  className="terminal-input border border-green-900 focus:border-green-500 rounded p-2 text-xs resize-none transition-colors w-full"
                  style={{ background: "rgba(0,255,65,0.03)" }}
                />
              </div>
              <button
                type="submit"
                className="text-xs px-4 py-2 rounded border border-green-700 glow-soft hover:glow hover:bg-green-900/20 transition-all duration-200 cursor-pointer"
              >
                [send message →]
              </button>
            </form>
          )}
        </section>
      </div>
    </PageLayout>
  );
}
