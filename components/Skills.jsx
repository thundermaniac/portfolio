"use client";

import { motion } from "framer-motion";
import {
  Layout,
  Server,
  Smartphone,
  Eye,
  Terminal,
  Database,
  Cloud,
  Wrench,
} from "lucide-react";

const groups = [
  {
    icon: Layout,
    title: "Frontend",
    skills: ["React.js", "Next.js", "Redux", "JavaScript (ES6+)", "TypeScript (Basic)", "Tailwind CSS", "CSS3", "Material UI"],
  },
  {
    icon: Server,
    title: "Backend",
    skills: ["Node.js", "Express.js", "Python", "Django REST Framework", "FastAPI", "REST API design", "WebSocket", "Firebase", "Razorpay"],
  },
  {
    icon: Smartphone,
    title: "Mobile",
    skills: ["Flutter", "Dart", "App Store Connect", "Google Play Console"],
  },
  {
    icon: Eye,
    title: "Computer Vision",
    skills: ["YOLOv8 (Ultralytics)", "OpenCV", "Shapely", "ROI detection", "Tracking"],
  },
  {
    icon: Terminal,
    title: "Edge & Linux",
    skills: ["Raspberry Pi OS", "systemd services", "cron scheduling", "Shell scripting"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["MySQL / MariaDB", "MongoDB", "PostgreSQL"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: ["Google Cloud Platform", "Google Drive API", "CI/CD", "Git"],
  },
  {
    icon: Wrench,
    title: "Tools",
    skills: ["Postman", "Swagger"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="mono-label">Toolkit</span>
          <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl tracking-tight">
            Skills & <span className="gradient-text">technologies</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {groups.map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="card-hover rounded-xl border border-line bg-panel/60 backdrop-blur-sm p-6"
              >
                <div className="h-10 w-10 grid place-items-center rounded-lg border border-cyan/30 bg-cyan/5 text-cyan mb-4">
                  <Icon size={18} />
                </div>
                <h3 className="font-display font-semibold text-lg mb-3">{g.title}</h3>
                <ul className="space-y-1.5">
                  {g.skills.map((s) => (
                    <li key={s} className="text-sm text-mist flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-cyan/60" />
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
