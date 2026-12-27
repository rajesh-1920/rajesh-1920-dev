import type { Metadata, Viewport } from "next";

import { basePath, site } from "@/data/site";
import { JSONLD } from "@/components/layout/SEO";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  icons: { icon: [{ url: `${basePath}/favicon.svg`, type: "image/svg+xml" }] },
  manifest: `${basePath}/site.webmanifest`,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: `${site.url}/images/profile-picture.jpg`,
        width: 800,
        height: 800,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [`${site.url}/images/profile-picture.jpg`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0f19" },
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const themeInitScript = `try{var s=localStorage.getItem("portfolio-theme");var t=s==="dark"||s==="light"?s:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.classList.toggle("light",t==="light");r.setAttribute("data-theme",t);}catch(e){}`;

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col print:block print:min-h-0 bg-bg-primary text-ink-primary font-sans antialiased selection:bg-accent-primary/20 selection:text-ink-primary">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only print:hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:border focus:border-accent-primary focus:bg-bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-accent-primary focus:shadow-xl"
          >
            Skip to main content
          </a>
          <div className="print:hidden">
            <Navbar />
          </div>
          <main id="main-content" className="flex-1 print:block">
            {children}
          </main>
          <div className="print:hidden">
            <Footer />
          </div>
          <JSONLD />
        </ThemeProvider>
      </body>
    </html>
  );
}
