import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/providers/app-providers";

export const metadata: Metadata = {
  title: {
    default: "MediConnect Care",
    template: "%s | MediConnect Care"
  },
  description: "AI-powered hospital appointment, telemedicine, patient records, payments, and care dashboard platform.",
  applicationName: "MediConnect Care",
  icons: {
    icon: "/favicon.svg"
  },
  keywords: ["hospital management", "doctor appointment", "telemedicine", "patient dashboard", "healthcare platform"],
  authors: [{ name: "MediConnect Care" }],
  openGraph: {
    title: "MediConnect Care",
    description: "Book doctors, manage online consultations, track reports, and coordinate healthcare from one secure frontend.",
    type: "website",
    locale: "en_US"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
