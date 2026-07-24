import type { Metadata, Viewport } from "next";
import { Archivo, League_Spartan } from "next/font/google";
import "./globals.css";

/* body voice */
const body = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

/* logo / heading voice — League Spartan, rendered lowercase for the wordmark */
const logo = League_Spartan({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Asteria — Websites that get you more clients",
  description:
    "Asteria builds clean, modern, functional websites for plumbers, electricians, builders, landscapers and local service businesses — designed to get you found on Google and turn visitors into paying customers.",
};

export const viewport: Viewport = { themeColor: "#1800ad" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${logo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
