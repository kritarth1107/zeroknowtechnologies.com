import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DesignSystem } from "@/components/DesignSystem";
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
    default: "Zeroknow Technologies | Privacy-first software & AI products",
    template: "%s | Zeroknow Technologies"
  },
  description: "Zeroknow Technologies Private Limited is a product studio in India. We build privacy-first software and AI products, including Mahajaan and Bhoo.",
  keywords: [
    "Zeroknow Technologies",
    "Zeroknow Technologies Private Limited",
    "product studio India",
    "privacy-first software",
    "AI products",
    "Mahajaan",
    "Bhoo",
    "software company India"
  ],
  authors: [{ name: "Zeroknow Technologies" }],
  creator: "Zeroknow Technologies",
  publisher: "Zeroknow Technologies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://zeroknowtechnologies.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zeroknow Technologies | Privacy-first software & AI products",
    description: "A product studio in India. We build privacy-first software and AI products, including Mahajaan and Bhoo.",
    url: "https://zeroknowtechnologies.com",
    siteName: "Zeroknow Technologies",
    images: [
      {
        url: "/0-logo.png",
        width: 800,
        height: 800,
        alt: "ZeroKnow Technologies Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeroknow Technologies | Privacy-first software & AI products",
    description: "A product studio in India building privacy-first software and AI products.",
    images: ["/0-logo.png"],
  },
  icons: {
    icon: "/0-logo.png",
    shortcut: "/0-logo.png",
    apple: "/0-logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DesignSystem />
        {children}
      </body>
    </html>
  );
}
