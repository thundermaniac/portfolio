"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown, MapPin, Download } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stats = [
  { value: "3+", label: "Years building" },
  { value: "2", label: "App stores shipped" },
  { value: "~35%", label: "Load time cut" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="flex items-center gap-2 mb-6">
            <span className="mono-label">Full Stack Developer (MERN)</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-extrabold leading-[0.95] tracking-tight text-5xl sm:text-6xl lg:text-7xl"
          >
            Hariharan SM
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-lg sm:text-xl text-slate-300 leading-relaxed"
          >
            I build production-grade web applications — from{" "}
            <span className="text-chalk">real-time AI monitoring systems</span> and{" "}
            <span className="text-chalk">government analytics dashboards</span> to a{" "}
            <span className="text-chalk">cross-platform mobile app</span> published on
            both the App Store and Play Store. Comfortable across the stack, from UI
            performance to backend services and Linux-based edge deployment.
          </motion.p>

          <motion.div variants={item} className="mt-6 flex items-center gap-2 text-mist text-sm">
            <MapPin size={15} className="text-cyan" />
            Madurai, Tamil Nadu, India
          </motion.div>

          <motion.p variants={item} className="mt-3 text-sm text-cyan">
            15-day notice period · Open to relocation (Bangalore/Chennai/Hyderabad) · Open to freelance projects
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan text-ink font-semibold hover:bg-cyan-soft transition-colors"
            >
              View my work
              <ArrowDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line text-chalk hover:border-cyan/50 transition-colors"
            >
              Contact me
            </a>
            <a
              href="https://drive.google.com/file/d/1OYmbbUKH2yfoDhZ5UnPQViYqj124n6A5/view?usp=sharing"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-cyan/40 text-cyan hover:bg-cyan hover:text-ink transition-colors"
            >
              <Download size={17} />
              Download Resume
            </a>

            <div className="flex items-center gap-3 sm:ml-2">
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
                  className="h-11 w-11 grid place-items-center rounded-full border border-line text-mist hover:text-cyan hover:border-cyan/50 transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-16 grid grid-cols-3 gap-4 max-w-xl border-t border-line pt-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display font-bold text-3xl gradient-text">{s.value}</div>
                <div className="text-xs text-mist mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-mist"
      >
        <ArrowDown size={20} className="animate-float" />
      </motion.div>
    </section>
  );
}
