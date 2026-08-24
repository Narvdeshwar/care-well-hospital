import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://care-well-hospital-six.vercel.app"),
  title: "Care Well Super Speciality Hospital | Best Hospital in Nandaur, Mehdawal",
  description: "Care Well Super Speciality Hospital provides advanced healthcare, 24/7 emergency services, and free treatment under Ayushman Bharat Yojana in Nandaur, Uttar Pradesh.",
  keywords: ["Hospital in Nandaur", "Best hospital in Mehdawal", "Ayushman Bharat Hospital", "Emergency Hospital UP", "Care Well Super Speciality Hospital", "Cashless treatment"],
  authors: [{ name: "Care Well Hospital" }],
  openGraph: {
    title: "Care Well Super Speciality Hospital",
    description: "Advanced healthcare and compassionate care, under one roof. 24/7 emergency response.",
    url: "https://care-well-hospital-six.vercel.app", // Adjust if domain changes
    siteName: "Care Well Super Speciality Hospital",
    images: [
      {
        url: "/hero-section.webp",
        width: 1200,
        height: 630,
        alt: "Care Well Super Speciality Hospital Building",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Care Well Super Speciality Hospital",
    description: "24/7 Emergency response and advanced healthcare in Nandaur.",
    images: ["/hero-section.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
