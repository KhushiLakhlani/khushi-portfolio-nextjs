import { Analytics } from "@vercel/analytics/next";
import ThemeProvider from "@/components/ThemeProvider";
import LinkClickTracker from "@/components/LinkClickTracker";
import "./globals.css";
import { meta } from "@/content/site";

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
    images: [{ url: "/profile.jpg", alt: "Khushi Lakhlani" }],
  },
  twitter: { card: "summary", title: meta.title, description: meta.description, images: ["/profile.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        <LinkClickTracker />
        <Analytics />
      </body>
    </html>
  );
}