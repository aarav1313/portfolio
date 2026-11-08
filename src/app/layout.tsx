import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers";
import { Navbar } from "@/components/navigation/Navbar";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { Backdrop } from "@/components/ui/Backdrop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aarav Singh Negi — Product • AI • Engineering",
  description:
    "I design and ship AI-driven products that scale. Apps, agents, games and a camera that never stays in the bag.",
  openGraph: {
    title: "Aarav Singh Negi — Product • AI • Engineering",
    description:
      "I design and ship AI-driven products that scale. Apps, agents, games and a camera that never stays in the bag.",
    url: "https://yourportfolio.com",
    siteName: "Aarav Singh Negi Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} ${instrument.variable} bg-background text-foreground antialiased min-h-screen relative overflow-x-hidden`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Subtle noise grain */}
          <svg
            aria-hidden
            className="pointer-events-none fixed isolate z-50 opacity-[0.035] mix-blend-soft-light w-full h-full"
          >
            <filter id="grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.80"
                numOctaves="4"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#grain)" />
          </svg>

          <Backdrop />
          <CursorGlow />
          <Navbar />
          <main className="relative z-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
