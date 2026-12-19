"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Languages, Award } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="mono-label">Background</span>
          <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl tracking-tight">
            Experience & <span className="gradient-text">education</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-7 sm:p-9"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="h-10 w-10 grid place-items-center rounded-lg border border-cyan/30 bg-cyan/5 text-cyan">
                <Briefcase size={18} />
              </div>
              <h3 className="font-display font-semibold text-xl">Experience</h3>
            </div>

            <div className="relative pl-7 border-l border-line">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-cyan shadow-glow" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display font-semibold text-lg">
                  Full Stack Developer (MERN)
                </h4>
                <span className="font-mono text-xs text-cyan">May 2023 – Present</span>
              </div>
              <p className="text-mist mt-1">COS Artificial Intelligence Pvt. Ltd.</p>
              <p className="mt-4 text-sm text-chalk/90 leading-relaxed">
                Building production web applications across AI toll enforcement,
                edge computer vision, and government analytics. Work spans the full
                stack — React performance optimization, Node/Django backends,
                database design, and Linux-based deployment on Raspberry Pi — plus
                shipping a Flutter app to both major app stores.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["VIDES", "Wheel Counting", "VMS", "Step2TNCDBR"].map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-1 rounded-md border border-line bg-panel2 text-mist"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education + Languages */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-7 sm:p-9"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 grid place-items-center rounded-lg border border-cyan/30 bg-cyan/5 text-cyan">
                  <GraduationCap size={18} />
                </div>
                <h3 className="font-display font-semibold text-xl">Education</h3>
              </div>
              <h4 className="font-display font-semibold">
                B.Sc. Computer Science
              </h4>
              <p className="text-mist text-sm mt-1">The Sourashtra College, Madurai</p>
              <p className="font-mono text-xs text-cyan mt-2">Graduated April 2022</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-7 sm:p-9"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 grid place-items-center rounded-lg border border-cyan/30 bg-cyan/5 text-cyan">
                  <Languages size={18} />
                </div>
                <h3 className="font-display font-semibold text-xl">Languages</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-chalk">Tamil</span>
                  <span className="font-mono text-xs text-mist">Native</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-chalk">English</span>
                  <span className="font-mono text-xs text-mist">Professional working proficiency</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-7 sm:p-9"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 grid place-items-center rounded-lg border border-cyan/30 bg-cyan/5 text-cyan">
                  <Award size={18} />
                </div>
                <h3 className="font-display font-semibold text-xl">Certifications</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-chalk">Claude Code in Action</span>
                  <span className="font-mono text-xs text-mist">Anthropic</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-chalk">SQL (Basic)</span>
                  <span className="font-mono text-xs text-mist">HackerRank</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
