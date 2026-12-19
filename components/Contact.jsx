"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "someone"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:haran0594@gmail.com?subject=${subject}&body=${body}`;
  };

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <section id="contact" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="mono-label">Get in touch</span>
            <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl tracking-tight">
              Let&apos;s build <span className="gradient-text">something</span>
            </h2>
            <p className="mt-5 text-mist leading-relaxed max-w-md">
              Open to full stack roles and interesting problems. The quickest way to
              reach me is email or LinkedIn — I usually reply within a day.
            </p>
            <p className="mt-3 text-sm text-cyan">
              15-day notice period · Open to relocation (Bangalore/Chennai/Hyderabad) · Open to freelance projects
            </p>

            <div className="mt-9 space-y-3">
              {[
                { icon: Mail, label: "haran0594@gmail.com", href: "mailto:haran0594@gmail.com" },
                { icon: Phone, label: "+91 63827 08824", href: "tel:+916382708824" },
                { icon: Github, label: "github.com/thundermaniac", href: "https://github.com/thundermaniac" },
                {
                  icon: Linkedin,
                  label: "linkedin.com/in/hariharan-sm-72a025268",
                  href: "https://linkedin.com/in/hariharan-sm-72a025268",
                },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-line bg-panel/60 backdrop-blur-sm px-5 py-4 hover:border-cyan/40 transition-colors"
                >
                  <span className="h-10 w-10 grid place-items-center rounded-lg border border-cyan/30 bg-cyan/5 text-cyan">
                    <Icon size={18} />
                  </span>
                  <span className="text-sm text-chalk group-hover:text-cyan transition-colors">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-7 sm:p-9 space-y-5"
          >
            <div>
              <label className="block text-sm text-mist mb-2">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={update("name")}
                className="w-full rounded-lg bg-panel2 border border-line px-4 py-3 text-chalk placeholder-mist/50 focus:border-cyan/50 focus:outline-none focus:ring-1 focus:ring-cyan/30 transition"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm text-mist mb-2">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={update("email")}
                className="w-full rounded-lg bg-panel2 border border-line px-4 py-3 text-chalk placeholder-mist/50 focus:border-cyan/50 focus:outline-none focus:ring-1 focus:ring-cyan/30 transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm text-mist mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={update("message")}
                className="w-full rounded-lg bg-panel2 border border-line px-4 py-3 text-chalk placeholder-mist/50 focus:border-cyan/50 focus:outline-none focus:ring-1 focus:ring-cyan/30 transition resize-none"
                placeholder="Tell me about the role or project…"
              />
            </div>
            <button
              type="submit"
              className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-cyan text-ink font-semibold hover:bg-cyan-soft transition-colors"
            >
              Send message
              <Send size={17} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
            <p className="text-xs text-mist text-center">
              Opens your email client with the message pre-filled.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
