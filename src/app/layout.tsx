import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers";
import { Navbar } from "@/components/navigation/Navbar";
import { CursorGlow } from "@/components/ui/CursorGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aarav Singh Negi — Product • AI • Engineering",
  description: "I design and ship AI-driven products that scale.",
  openGraph: {
    title: "Aarav Singh Negi — Product • AI • Engineering",
    description: "I design and ship AI-driven products that scale.",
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
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased selection:bg-foreground selection:text-background min-h-screen relative overflow-x-hidden`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Subtle noise grain setup */}
          <svg className="pointer-events-none fixed isolate z-50 opacity-[0.03] mix-blend-soft-light w-full h-full">
            <filter id="pedroduarteisalegend">
              <feTurbulence type="fractalNoise" baseFrequency="0.80" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#pedroduarteisalegend)" />
          </svg>

          <CursorGlow />
          <Navbar />
          <main className="relative z-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
