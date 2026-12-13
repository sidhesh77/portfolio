import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/caveat/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sidhesh Kumar — Software Developer",
  description: "Explore Sidhesh Kumar’s projects, experience, and résumé. Real-time collaboration, web applications, and network tools built with TypeScript, Python, and Rust.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem('sk-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
