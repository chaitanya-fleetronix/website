import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { DotField } from "@/components/layout/DotField";
import { ToastProvider } from "@/components/ui/Toast";
import { company } from "@/data/site";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} — Cargo protection and logistics visibility`,
    template: `%s — ${company.name}`,
  },
  description:
    "Fleetronix protects and monitors material movement across inbound and outbound logistics with cargo sealing, seal scanning, GPS/SIM tracking, control-tower monitoring, alerts and analytics.",
  applicationName: company.name,
  metadataBase: new URL("https://fleetronix.io"),
  openGraph: {
    type: "website",
    siteName: company.name,
    title: "Protect your cargo. Stay in control of every trip.",
    description:
      "Cargo sealing, real-time tracking, proactive monitoring and operational insights for mining, steel, cement, manufacturing and bulk cargo logistics.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0b0d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} data-scroll-behavior="smooth">
      <body className="min-h-dvh flex flex-col">
        <DotField />
        <ToastProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </ToastProvider>
      </body>
    </html>
  );
}
