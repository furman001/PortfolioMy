import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMART AI | Furman Ali",
  description:
    "Futuristic AI & Robotics portfolio — Furman Ali (Generative AI Automation Engineer)."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}

