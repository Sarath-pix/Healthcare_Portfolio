
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Venkatesan Mahalingam | Healthcare Marketing Leader",
  description:
    "Professional portfolio of Venkatesan Mahalingam, Senior General Manager - Marketing at Royal Care Super Speciality Hospital, Coimbatore. Showcasing healthcare leadership, marketing experience and community initiatives.",
  keywords: [
    "Venkatesan Mahalingam",
    "Healthcare Marketing",
    "Healthcare Leadership",
    "Hospital Marketing",
    "Royal Care Super Speciality Hospital",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
