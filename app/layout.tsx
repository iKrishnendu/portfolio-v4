import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/theme/theme-provider";
import ScrollToTop from "@/components/common/scroll-to-top";
import AppShell from "@/components/layout/appShell";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Krishnendu Sahoo — Software Developer & Full Stack Engineer",
    template: "%s | Krishnendu Sahoo",
  },
  description:
    "Portfolio of Krishnendu Sahoo, a full stack software developer experienced in MERN, Next.js, TypeScript, and modern web technologies. View projects, experience, and contact details.",
  keywords: [
    "Krishnendu Sahoo",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "MERN Stack Developer",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Krishnendu Sahoo" }],
  creator: "Krishnendu Sahoo",
  metadataBase: new URL("https://sahoo.vercel.app"),

  openGraph: {
    title: "Krishnendu Sahoo — Software Developer & Full Stack Engineer",
    description:
      "Portfolio of Krishnendu Sahoo showcasing full stack projects, skills, and experience.",
    url: "https://sahoo.vercel.app",
    siteName: "Krishnendu Sahoo Portfolio",
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: "Krishnendu Sahoo Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Krishnendu Sahoo — Software Developer & Full Stack Engineer",
    description:
      "Portfolio of Krishnendu Sahoo showcasing full stack projects, skills, and experience.",
    images: ["/images/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <AppShell>
            {children}
            <ScrollToTop />
            <Analytics />
          </AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
