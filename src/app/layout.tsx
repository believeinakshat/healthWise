import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "HealthWise: check your risk of diabetes, heart disease and kidney disease",
  description: "Three quick checks, scored with published medical questionnaires. Your answers never leave your device.",
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#17263a" }, { color: "#e8e4f7" }] };

// Picks light or dark before the first paint. The key is shared with the portfolio.
const pickTheme = `try{var t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;if(new URLSearchParams(location.search).has('card'))document.documentElement.classList.add('in-card')`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: pickTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
