"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export function CaseStudyShell({ category, title, subtitle, stack, children }) {
  return (
    <main className="relative max-w-3xl mx-auto px-6 pt-28 pb-24">
      <Link
        href="/#work"
        className="group inline-flex items-center gap-2 text-sm text-mist hover:text-cyan transition-colors mb-10"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
        Back to work
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="mono-label">{category}</span>
        <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && <p className="mt-4 text-mist text-lg leading-relaxed">{subtitle}</p>}
        {stack && (
          <div className="mt-6 flex flex-wrap gap-2">
            {stack.map((s) => (
              <span
                key={s}
                className="text-xs font-mono px-2.5 py-1 rounded-md border border-line bg-panel2 text-mist"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </motion.header>

      <div className="mt-12 space-y-12">{children}</div>
    </main>
  );
}

export function Section({ label, title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      {label && <span className="mono-label">{label}</span>}
      {title && (
        <h2 className="mt-2 font-display font-bold text-2xl tracking-tight mb-5">
          {title}
        </h2>
      )}
      <div className="space-y-4 text-chalk/90 leading-relaxed">{children}</div>
    </motion.section>
  );
}

export function Code({ lang, children }) {
  return (
    <div className="rounded-xl border border-line bg-[#0a0f1c] overflow-hidden">
      {lang && (
        <div className="px-4 py-2 border-b border-line flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan/40" />
          <span className="font-mono text-[11px] text-mist uppercase tracking-wider">
            {lang}
          </span>
        </div>
      )}
      <pre className="p-4 overflow-x-auto">
        <code className="font-mono text-sm text-chalk/90 leading-relaxed whitespace-pre">
          {children}
        </code>
      </pre>
    </div>
  );
}

export function Steps({ items }) {
  return (
    <ol className="space-y-4">
      {items.map((it, i) => (
        <li key={i} className="flex gap-4">
          <span className="shrink-0 h-7 w-7 grid place-items-center rounded-full border border-cyan/30 bg-cyan/5 text-cyan font-mono text-xs">
            {i + 1}
          </span>
          <span className="pt-0.5 text-chalk/90 leading-relaxed">{it}</span>
        </li>
      ))}
    </ol>
  );
}

export function Callout({ children }) {
  return (
    <div className="rounded-xl border border-cyan/20 bg-cyan/5 p-5 text-sm text-chalk/90 leading-relaxed">
      {children}
    </div>
  );
}
