import { CodeXmlIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "cos-ai",
    companyName: "COS Artificial Intelligence Pvt. Ltd.",
    location: "Madurai, Tamil Nadu, India",
    positions: [
      {
        id: "1",
        title: "Full Stack Developer (MERN)",
        employmentPeriod: { start: "05.2023" },
        employmentType: "Full-time",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- Building production web applications across AI toll enforcement, edge computer vision, and government analytics.
- React performance optimization (~35% initial load-time cut), real-time WebSocket dashboards, ANPR/OCR and e-challan workflows.
- Node.js/Express and Python backends (Django REST Framework, FastAPI \u2014 2 years professional), PostgreSQL/MySQL/MongoDB.
- Linux-based edge deployment on Raspberry Pi (systemd, cron, automated backups); Flutter app shipped to both app stores.`,
        skills: ["React.js","Next.js","Node.js","Express.js","Python","Django REST Framework","FastAPI","PostgreSQL","MongoDB","Flutter","WebSocket","GCP"],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
]
