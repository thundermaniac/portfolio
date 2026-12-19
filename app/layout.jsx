import "./globals.css";

export const metadata = {
  title: "Hariharan SM — Full Stack Developer (MERN)",
  description:
    "Full Stack Developer (MERN) with 3+ years building production-grade web apps, real-time AI monitoring systems, government analytics dashboards, and cross-platform mobile apps.",
  keywords: [
    "Full Stack Developer",
    "MERN Stack",
    "React Developer",
    "Node.js",
    "Hariharan SM",
    "Computer Vision",
    "YOLOv8",
    "Flutter",
  ],
  authors: [{ name: "Hariharan SM" }],
  openGraph: {
    title: "Hariharan SM — Full Stack Developer (MERN)",
    description:
      "Full Stack Developer (MERN) building real-time AI systems, analytics dashboards, and mobile apps.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hariharan SM — Full Stack Developer (MERN)",
    description:
      "Full Stack Developer (MERN) building real-time AI systems, analytics dashboards, and mobile apps.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#070b14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-atmosphere" />
        <div className="bg-grid" />
        <div className="bg-grain" />
        {children}
      </body>
    </html>
  );
}
