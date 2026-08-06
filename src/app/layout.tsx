import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/public/header";
import { PROFILE } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://nopal-fz.vercel.app"
  ),
  title: `${PROFILE.name} | AI Engineer`,
  description:
    "Portfolio Data Scientist & AI Engineer: RAG/LLM systems, MLOps pipelines, data engineering, dan AI agents.",
  openGraph: {
    title: `${PROFILE.name} | AI Engineer`,
    description:
      "RAG/LLM systems, MLOps pipelines, data engineering, and AI agents.",
    url: "/",
    siteName: PROFILE.displayName,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${PROFILE.name} — Data Scientist & AI Engineer` }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name}| AI Engineer`,
    description: "RAG/LLM systems, MLOps pipelines, data engineering, and AI agents.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <Header />
          {children}
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
