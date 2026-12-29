import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({ src: "./geist.woff2", weight: "100 900" });

export const metadata: Metadata = {
  title: "Sasmitha Liyanage — Full Stack Developer",
  description: "Selected projects by Sasmitha Liyanage, a full stack developer and computer science undergraduate in Sri Lanka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.className}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
