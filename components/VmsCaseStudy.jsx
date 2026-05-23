"use client";

import { CaseStudyShell, Section, Code, Steps, Callout } from "@/components/case-study-ui";

export default function VmsCaseStudy() {
  return (
    <CaseStudyShell
      category="Case Study · Edge Infrastructure"
      title="VMS — Edge Video Management System on Raspberry Pi"
      subtitle="The infrastructure that runs the detection pipeline unattended, 24/7, on Raspberry Pi edge devices — from OS provisioning and database design to auto-recovering services and automated cloud backup."
      stack={["Raspberry Pi OS", "MariaDB / MySQL", "systemd", "cron", "Python", "Google Drive API"]}
    >
      <Section label="Overview" title="The role it plays">
        <p>
          VMS is the operations layer beneath the computer vision pipeline. Where
          the detection script handles the vision work, VMS handles everything
          that keeps it running in the field: provisioning the device, persisting
          a record of every captured video, restarting automatically after a
          crash, and backing footage up to the cloud on a schedule.
        </p>
      </Section>

      <Section label="Provisioning" title="First-time Raspberry Pi setup">
        <Steps
          items={[
            "Insert a microSD card (or reader) into the host computer.",
            "Download and install the official Raspberry Pi Imager from raspberrypi.com/software.",
            "Flash Raspberry Pi OS to the card and boot the device.",
          ]}
        />
      </Section>

      <Section label="Database" title="Installing & securing MySQL/MariaDB">
        <p>Update the system, then install the MariaDB server:</p>
        <Code lang="bash">{`sudo apt update
sudo apt upgrade
sudo apt install mariadb-server`}</Code>
        <p>Harden the installation and log in:</p>
        <Code lang="bash">{`sudo mysql_secure_installation
sudo mysql -u root -p`}</Code>
      </Section>

      <Section title="Schema design">
        <p>
          A dedicated table tracks every captured video through its lifecycle —
          file metadata, timestamps, processing status, and upload state — so the
          full capture-to-cloud flow is auditable.
        </p>
        <Code lang="sql">{`CREATE DATABASE employees;

CREATE TABLE live_video_record (
    ID             INT AUTO_INCREMENT PRIMARY KEY,
    File_name      VARCHAR(255) NOT NULL,
    Start_time     DATETIME     NOT NULL,
    End_time       DATETIME     NOT NULL,
    File_extension VARCHAR(10)  NOT NULL,
    Status         VARCHAR(20)  NOT NULL,
    upload_Status  VARCHAR(20)  NOT NULL
);`}</Code>
        <Callout>
          <strong className="text-chalk">Common access-denied fix.</strong> If a
          script hits <code className="font-mono text-cyan text-[0.9em]">(1698, "Access denied for user 'root'@'localhost'")</code>, reset the root password and flush privileges:
          <div className="mt-3">
            <Code lang="sql">{`USE mysql;
SET PASSWORD FOR 'root'@'localhost' = PASSWORD('YOUR_PASSWORD');
FLUSH PRIVILEGES;
QUIT;`}</Code>
          </div>
        </Callout>
      </Section>

      <Section label="Reliability" title="Auto-starting service with systemd">
        <p>
          A systemd unit keeps the video-processing script alive — starting it on
          boot and restarting it automatically if it ever crashes, which is
          essential for an unattended edge device.
        </p>
        <Code lang="bash">{`sudo nano /etc/systemd/system/video_process.service`}</Code>
        <Code lang="ini">{`[Unit]
Description=Video Processing Script Service
After=multi-user.target

[Service]
ExecStart=/usr/bin/python3 /home/pi/VMS/video_process.py
WorkingDirectory=/home/pi/VMS/
Restart=always
User=pi

[Install]
WantedBy=multi-user.target`}</Code>
        <p>Reload systemd and enable the service so it survives reboots:</p>
        <Code lang="bash">{`sudo systemctl daemon-reload
sudo systemctl enable video_process
sudo systemctl start video_process`}</Code>
      </Section>

      <Section label="Backup" title="Scheduled Google Drive upload">
        <p>
          A cron job uploads processed footage to Google Drive — once at every
          reboot and again every hour — giving long-term archival and remote
          access without manual intervention.
        </p>
        <Code lang="bash">{`crontab -e`}</Code>
        <Code lang="cron">{`@reboot   /usr/bin/python3 /home/hari/VMS/servicedrive.py
0 * * * * /usr/bin/python3 /home/hari/VMS/servicedrive.py`}</Code>
      </Section>

      <Section label="Result" title="What this adds up to">
        <p>
          Together these pieces turn a Raspberry Pi into a reliable, self-healing
          capture node: it boots, runs the detection pipeline, records each video
          to a structured database, recovers on its own from failures, and
          archives everything to the cloud — all without anyone on site.
        </p>
      </Section>
    </CaseStudyShell>
  );
}
