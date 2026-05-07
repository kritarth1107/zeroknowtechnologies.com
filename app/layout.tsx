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
  title: {
    default: "ZeroKnow Technologies | Privacy-first Software & AI Infrastructure",
    template: "%s | ZeroKnow Technologies"
  },
  description: "Cryptographically secure, AI-native software for Indian professionals and enterprises. Zero-knowledge architecture, DPDP Act 2023 compliant, and built on sovereign Indian infrastructure.",
  keywords: [
    "ZeroKnow Technologies", "ZeroKnowledge", "Privacy-first Software", "Secure SaaS India",
    "DPDP Act 2023 compliance", "Zero-Knowledge Architecture", "AI-native Software",
    "Cryptographic Security", "Data Sovereignty India", "MeitY Empanelled Hosting",
    "Secure Document Intelligence", "Practice Management Software for CAs",
    "Secure EMR for Doctors", "Legal Case Management India", "End-to-End Encryption",
    "AES-256-GCM", "Shamir Secret Sharing", "Blockchain for Government",
    "Secure Collaboration Platform", "Indian Data Residency", "Privacy AI",
    "Handwritten OCR India", "Vernacular AI Search", "Secure Vault for MSMEs",
    "SaaS", "Software", "Enterprise Security", "Data Protection", "Privacy by Design",
    "Indian Tech Stack", "Sovereign Cloud", "Cybersecurity India", "Confidential Computing",
    "Best privacy software India", "Most secure collaboration tool", "Trusted by CAs and Doctors",
    "Affordable secure SaaS", "Top AI software for professionals", "Secure WhatsApp alternative",
    "Encrypted file sharing India", "Privacy compliance tool", "Secure practice management",
    "Digital transformation India", "Next-gen cybersecurity", "Indian software for Indian business",
    "Professional grade security", "Zero trust architecture", "Secure data management",
    "Enterprise grade AI", "Scalable secure software", "Reliable software for SMEs"
  ],
  authors: [{ name: "ZeroKnow Technologies" }],
  creator: "ZeroKnow Technologies",
  publisher: "ZeroKnow Technologies",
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
    title: "ZeroKnow Technologies | The Foundation of Digital Privacy",
    description: "Built for those who need security the most. Professional software for India's trusted advisors.",
    url: "https://zeroknowtechnologies.com",
    siteName: "ZeroKnow Technologies",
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
    title: "ZeroKnow Technologies | Privacy-first Software",
    description: "Cryptographically secure, AI-native software for Indian professionals and enterprises.",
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
