"use client";

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <div className="font-display font-extrabold text-lg">
            Hariharan SM
          </div>
          <p className="text-sm text-mist mt-1">
            Full Stack Developer (MERN) · Madurai, India
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/thundermaniac", label: "GitHub" },
            {
              icon: Linkedin,
              href: "https://linkedin.com/in/hariharan-sm-72a025268",
              label: "LinkedIn",
            },
            { icon: Mail, href: "mailto:haran0594@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="h-10 w-10 grid place-items-center rounded-full border border-line text-mist hover:text-cyan hover:border-cyan/50 transition-colors"
            >
              <Icon size={17} />
            </a>
          ))}
          <a
            href="#"
            aria-label="Back to top"
            className="h-10 w-10 grid place-items-center rounded-full border border-cyan/40 text-cyan hover:bg-cyan hover:text-ink transition-colors ml-1"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="max-w-6xl mx-auto px-6 py-5 text-center text-xs text-mist">
          © {new Date().getFullYear()} Hariharan SM. Built with Next.js, Tailwind CSS & Framer Motion.
        </div>
      </div>
    </footer>
  );
}
