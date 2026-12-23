import type { Metadata } from "next";
import { Geist, Geist_Mono, Young_Serif } from "next/font/google";
import "./globals.css";
import { CopyGuard } from "@/components/copy-guard";
import { greetingInit } from "@/components/greeting";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Mono face for eyebrow labels, metadata, button labels and code.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Display face for page titles and section headings (single 400 weight).
const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alexfracazo.com"),
  title: "Alex Fracazo - Product Designer",
  description:
    "I take products from idea to working software. A product designer who sweats the details and iterates fast on feedback.",
  icons: {
    shortcut: "/images/favicon.svg",
    apple: "/images/webclip.svg",
  },
  openGraph: {
    title: "Alex Fracazo - Product Designer",
    description:
      "I take products from idea to working software. A product designer who sweats the details and iterates fast on feedback.",
    images: ["/images/opengraph.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Fracazo - Product Designer",
    description:
      "I take products from idea to working software. A product designer who sweats the details and iterates fast on feedback.",
    images: ["/images/opengraph.jpg"],
  },
};

/* Applies the saved (or system-preferred) theme before first paint so the
   page never flashes the wrong background. Mirrors the old inline script. */
const themeInit = `(function(){try{var s=localStorage.getItem('theme');var l=window.matchMedia('(prefers-color-scheme: light)').matches;var m=s||(l?'light':'dark');document.documentElement.classList.toggle('light',m==='light');}catch(e){}})();`;

/* Lets a page's first sections arrive one after another on a full load (see
   [data-enter] in globals.css). Runs before first paint so they start hidden
   without a flash, and lifts once they have played. Moving between pages is
   components/enter.tsx. */
const introInit = `(function(){try{var h=document.documentElement;h.classList.add('intro');addEventListener('load',function(){window.__intro=setTimeout(function(){h.classList.remove('intro');},2000);});}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${youngSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script dangerouslySetInnerHTML={{ __html: introInit }} />
        <script dangerouslySetInnerHTML={{ __html: greetingInit }} />
      </head>
      <body>
        {children}
        <CopyGuard />
      </body>
    </html>
  );
}
