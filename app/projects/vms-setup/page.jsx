import VmsCaseStudy from "@/components/VmsCaseStudy";

export const metadata = {
  title: "VMS — Edge Video Management System on Raspberry Pi — Hariharan SM",
  description:
    "Case study: Raspberry Pi edge infrastructure for 24/7 video capture — OS provisioning, MariaDB schema, systemd auto-recovery, and cron-based Google Drive backup.",
};

export default function Page() {
  return <VmsCaseStudy />;
}
