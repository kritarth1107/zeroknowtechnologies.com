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

const description =
  "Zeroknow Technologies Private Limited is a product studio in India. We build privacy-first software and AI products, including Mahajaan and Bhoo. DoqSeal is a past product.";

export const metadata: Metadata = {
  title: {
    default: "Zeroknow Technologies | Privacy-first software & AI products",
    template: "%s | Zeroknow Technologies",
  },
  description,
  keywords: [
    "Zeroknow Technologies",
    "Zeroknow Technologies Private Limited",
    "privacy-first software",
    "AI products",
    "product studio India",
    "Mahajaan",
    "Bhoo",
    "DoqSeal",
  ],
  authors: [{ name: "Zeroknow Technologies" }],
  creator: "Zeroknow Technologies",
  publisher: "Zeroknow Technologies Private Limited",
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
    description,
    url: "https://zeroknowtechnologies.com",
    siteName: "Zeroknow Technologies",
    images: [
      {
        url: "/0-logo.png",
        width: 800,
        height: 800,
        alt: "Zeroknow Technologies",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeroknow Technologies | Privacy-first software & AI products",
    description,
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
