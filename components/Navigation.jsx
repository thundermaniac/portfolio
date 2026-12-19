"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-ink/70 border-b border-line"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-display font-extrabold text-lg tracking-tight">
            Hariharan
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-cyan group-hover:scale-150 transition-transform" />
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-mist hover:text-chalk transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-cyan hover:after:w-full after:transition-all"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://drive.google.com/file/d/1OYmbbUKH2yfoDhZ5UnPQViYqj124n6A5/view?usp=sharing"
              download
              className="text-sm text-mist hover:text-chalk transition-colors"
            >
              Download Resume
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-sm font-medium px-4 py-2 rounded-full border border-cyan/40 text-cyan hover:bg-cyan hover:text-ink transition-all"
            >
              Get in touch
            </a>
          </li>
        </ul>

        <button
          className="md:hidden text-chalk"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-ink/95 backdrop-blur-xl border-b border-line"
          >
            <ul className="px-6 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block text-mist hover:text-cyan transition-colors py-1"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://drive.google.com/file/d/1OYmbbUKH2yfoDhZ5UnPQViYqj124n6A5/view?usp=sharing"
                  download
                  onClick={() => setOpen(false)}
                  className="block text-cyan py-1"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
