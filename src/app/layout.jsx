import { Analytics } from "@vercel/analytics/next";
import { Fraunces, Inter } from "next/font/google";
import LinkClickTracker from "@/components/LinkClickTracker";
import "./globals.css";
import { meta } from "@/content/site";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["opsz"], style: ["normal", "italic"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  metadataBase: new URL(meta.siteUrl),
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: "/",
    siteName: "Khushi Lakhlani",
    type: "website",
  },
  twitter: { card: "summary", title: meta.title, description: meta.description },
};

export default function RootLayout({ children }) {
  return (
    // Single light theme. data-theme stays "light" for StarBackground, which reads it.
    <html lang="en" data-theme="light" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that script runs, so scroll reveals only hide content when they can show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="antialiased">
        {children}
        <LinkClickTracker />
        <Analytics />
      </body>
    </html>
  );
}
