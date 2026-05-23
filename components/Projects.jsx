"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Cctv, ScanLine, HardDrive, LayoutDashboard, ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "vides",
    icon: Cctv,
    name: "VIDES",
    tagline: "Video Incident Detection & Enforcement System",
    summary:
      "AI-powered toll plaza monitoring platform with real-time vehicle detection, ANPR, and automated e-challan generation.",
    highlights: [
      "Cut initial dashboard load time ~35% with React lazy loading, code splitting, and memoized Redux selectors — reducing re-renders on the live monitoring view.",
      "Built a real-time monitoring dashboard consuming YOLO detection feeds over WebSockets, with live counts, plate OCR, and incident alerts at sub-second latency.",
      "Integrated Django REST APIs to power date-wise reporting, ATCC analytics, and automated e-challan workflows.",
      "Shipped an ANPR pipeline UI for searching, filtering, and exporting vehicle records across high-volume daily traffic.",
    ],
    stack: ["React.js", "Redux", "WebSocket", "Django DRF", "PostgreSQL", "GCP", "Material UI", "Swagger"],
  },
  {
    id: "wheel-counting",
    icon: ScanLine,
    name: "Vehicle Detection & Wheel Counting",
    tagline: "Dual-model YOLOv8 computer vision pipeline",
    summary:
      "Real-time vehicle tracking with YOLOv8 and a secondary model that counts wheels on each vehicle inside a polygon Region of Interest, exporting an annotated video.",
    highlights: [
      "Ran two YOLO models in tandem — a primary model for vehicle tracking and a custom-trained secondary model for fine-grained wheel detection.",
      "Used Shapely to define a polygon ROI and detect intersections, cropping only vehicles that enter the zone for inspection.",
      "Merged original and annotated frames into a single output video, labelling each vehicle type and its wheel count per frame.",
      "Automatically saved cropped vehicle images for auditing, with configurable FPS, codec, and ROI coordinates.",
    ],
    stack: ["Python", "YOLOv8", "OpenCV", "Shapely", "Pillow", "NumPy"],
    caseStudy: "/projects/vehicle-wheel-counting",
  },
  {
    id: "vms",
    icon: HardDrive,
    name: "VMS",
    tagline: "Edge Video Management System on Raspberry Pi",
    summary:
      "The edge infrastructure running the detection pipeline 24/7 on Raspberry Pi — OS provisioning, database, auto-recovering services, and automated cloud backup.",
    highlights: [
      "Built the full Pi software stack from scratch: Raspberry Pi OS setup, MariaDB/MySQL installation and hardening, and Python environment provisioning.",
      "Designed the live_video_record schema to track captured files, start/end timestamps, processing status, and upload state for end-to-end auditing.",
      "Configured a systemd service with crash recovery (Restart=always) for unattended 24/7 operation.",
      "Automated Google Drive backups via cron (@reboot and hourly) to archive processed footage for long-term, remote access.",
    ],
    stack: ["Raspberry Pi OS", "MariaDB/MySQL", "systemd", "cron", "Python", "Google Drive API"],
    caseStudy: "/projects/vms-setup",
  },
  {
    id: "step2tncdbr",
    icon: LayoutDashboard,
    name: "Step2TNCDBR",
    tagline: "Data Management & Analytics Dashboard",
    summary:
      "Full-stack analytics and data management platform for a Tamil Nadu government mobile app — land-use data upload, reporting, and role-based access.",
    highlights: [
      "Architected the data layer with Express.js and MySQL, supporting bulk land-use uploads, structured reports, and multi-role analytics views.",
      "Implemented Firebase Authentication with role-based access control (RBAC) for admin, data-entry, and viewer roles.",
      "Integrated Razorpay with server-side transaction verification and webhook handling for secure subscription and fee flows.",
      "Built the companion Flutter mobile app (iOS & Android), independently published to both the Apple App Store and Google Play Store.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Firebase", "Flutter"],
  },
];

const fade = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Projects() {
  return (
    <section id="work" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="mono-label">Selected Work</span>
          <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl tracking-tight">
            Things I&apos;ve <span className="gradient-text">shipped</span>
          </h2>
          <p className="mt-4 max-w-2xl text-mist">
            Production systems in toll enforcement, edge computer vision, and
            government analytics — built end to end.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.id}
                variants={fade}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="card-hover rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-7 sm:p-10"
              >
                <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8">
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 grid place-items-center rounded-xl border border-cyan/30 bg-cyan/5 text-cyan">
                        <Icon size={22} />
                      </div>
                      <span className="font-mono text-xs text-mist">
                        0{i + 1} / 0{projects.length}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display font-bold text-2xl sm:text-3xl">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-cyan text-sm font-medium">{p.tagline}</p>
                    <p className="mt-4 text-mist leading-relaxed">{p.summary}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="text-xs font-mono px-2.5 py-1 rounded-md border border-line bg-panel2 text-mist"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {p.caseStudy && (
                      <Link
                        href={p.caseStudy}
                        className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan hover:text-cyan-soft transition-colors"
                      >
                        Read case study
                        <ArrowUpRight
                          size={16}
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </Link>
                    )}
                  </div>

                  <ul className="space-y-4 lg:border-l lg:border-line lg:pl-8">
                    {p.highlights.map((h, idx) => (
                      <li key={idx} className="flex gap-3 text-sm leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan shrink-0" />
                        <span className="text-chalk/90">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
