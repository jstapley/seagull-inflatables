import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import ConditionalLayout from "@/components/layout/ConditionalLayout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://seagullinflatables.com"),
  title: {
    default: "Seagull Inflatables | Marine Safety Specialists — Antigua",
    template: "%s | Seagull Inflatables",
  },
  description:
    "Antigua's most trusted marine safety specialists since 1987. Life raft servicing, fire safety equipment, inflatables, outboards and GMDSS certification in Falmouth, Antigua.",
  keywords: [
    "life raft service Antigua",
    "marine safety Antigua",
    "GMDSS inspection Caribbean",
    "inflatable dinghy repair",
    "fire extinguisher service",
    "outboard engine repair Antigua",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://seagullinflatables.com",
    siteName: "Seagull Inflatables",
    images: [{ url: "/images/seagull-inflatables.png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
