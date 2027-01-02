import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "./data";
import "./globals.css";

const geist = localFont({ src: "./geist.woff2", weight: "100 900" });
const mono = localFont({ src: "./mono.woff2", weight: "100 900", variable: "--font-code" });

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  openGraph: { images: [{ url: "/social.png", width: 1200, height: 630, alt: profile.name + " — Full Stack Developer" }] },
  twitter: { card: "summary_large_image", images: ["/social.png"] },
  title: "Sasmitha Liyanage — Full Stack Developer",
  description: "Selected projects by Sasmitha Liyanage, a full stack developer and computer science undergraduate in Sri Lanka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={[geist.className, mono.variable].join(" ")}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("portfolio-theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
            if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
