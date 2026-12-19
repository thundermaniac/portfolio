import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "vides",
    title: "VIDES \u2014 Video Incident Detection & Enforcement System",
    period: { start: "05.2023" },
    link: "https://portfolio-mocha-one-kzia5ibkef.vercel.app",
    skills: ["React.js","Redux","WebSocket","Django DRF","PostgreSQL","GCP","Material UI","Swagger"],
    description: `AI-powered toll plaza monitoring platform with real-time vehicle detection, ANPR, and automated e-challan generation.
- Cut initial dashboard load time ~35% with React lazy loading, code splitting, and memoized Redux selectors.
- Built a real-time monitoring dashboard consuming YOLO detection feeds over WebSockets, with live counts, plate OCR, and incident alerts at sub-second latency.
- Integrated Django REST APIs for date-wise reporting, ATCC analytics, and automated e-challan workflows.
- Shipped an ANPR pipeline UI for searching, filtering, and exporting vehicle records across high-volume daily traffic.`,
    isExpanded: true,
  },
  {
    id: "wheel-counting",
    title: "Vehicle Detection & Wheel Counting",
    period: { start: "05.2023" },
    link: "https://github.com/thundermaniac/vehicle_count",
    skills: ["Python","YOLOv8","OpenCV","Shapely","Pillow","NumPy"],
    description: `Dual-model YOLOv8 computer vision pipeline: real-time vehicle tracking with a secondary model counting wheels inside a polygon Region of Interest, exporting an annotated video.
- Ran two YOLO models in tandem \u2014 vehicle tracking plus custom-trained wheel detection.
- Used Shapely polygon ROI intersection to crop only vehicles entering the zone.
- Merged original and annotated frames, labelling vehicle type and wheel count per frame.
- Auto-saved cropped vehicle images for auditing, with configurable FPS, codec, and ROI.`,
  },
  {
    id: "vms",
    title: "VMS \u2014 Edge Video Management System",
    period: { start: "05.2023" },
    link: "https://github.com/thundermaniac/VMS",
    skills: ["Raspberry Pi OS","MariaDB/MySQL","systemd","cron","Python","Google Drive API"],
    description: `Edge infrastructure running the detection pipeline 24/7 on Raspberry Pi \u2014 OS provisioning, database, auto-recovering services, automated cloud backup.
- Built the full Pi software stack from scratch: OS setup, MariaDB/MySQL hardening, Python provisioning.
- Designed the live_video_record schema for end-to-end auditing of captured footage.
- Configured a systemd service with crash recovery (Restart=always) for unattended operation.
- Automated Google Drive backups via cron (@reboot and hourly).`,
  },
  {
    id: "step2tncdbr",
    title: "Step2TNCDBR \u2014 Data Management & Analytics Dashboard",
    period: { start: "05.2023" },
    link: "https://portfolio-mocha-one-kzia5ibkef.vercel.app",
    skills: ["React.js","Node.js","Express.js","MySQL","Firebase","Flutter","Razorpay"],
    description: `Full-stack analytics and data management platform for a Tamil Nadu government mobile app \u2014 land-use data upload, reporting, and role-based access.
- Architected the data layer with Express.js and MySQL: bulk uploads, structured reports, multi-role analytics.
- Implemented Firebase Authentication with RBAC for admin, data-entry, and viewer roles.
- Integrated Razorpay with server-side verification and webhook handling.
- Built the companion Flutter app (iOS & Android), published to both the Apple App Store and Google Play Store.`,
  },
]
