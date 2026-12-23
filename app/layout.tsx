// app/layout.tsx
import Sidebar from "@/components/Sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { ReactNode } from "react";

export const metadata = {
  title: "FocusZen-Dashboard",
  description: "Plan your day and reach your goals",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="apple-touch-icon" href="/FocusZenLogo2.png" />
        <link rel="icon" href="/FocusZenLogo2.png" />
        {/* optional: explicit sizes */}
        <link rel="icon" sizes="192x192" href="/FocusZenLogo2.png" />
        <link rel="icon" sizes="512x512" href="/FocusZenLogo2.png" />
      </head>
      <body>
        <ThemeProvider>
          <Sidebar />
          <main>{children}</main>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
