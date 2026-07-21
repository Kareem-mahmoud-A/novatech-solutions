import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://novatech.solutions"),
  title: {
    default: "NovaTech Solutions | AI, Automation & Software Development Agency",
    template: "%s | NovaTech Solutions",
  },
  description:
    "NovaTech Solutions is a premium software development agency specializing in AI, automation, cloud applications, and web development. We transform businesses with enterprise-grade technology that scales.",
  keywords: [
    "AI development agency",
    "software development",
    "web development",
    "mobile apps",
    "cloud solutions",
    "automation",
    "machine learning",
    "Next.js agency",
    "React development",
    "TypeScript",
    "software consulting",
  ],
  authors: [{ name: "NovaTech Solutions", url: "https://novatech.solutions" }],
  creator: "NovaTech Solutions",
  publisher: "NovaTech Solutions",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://novatech.solutions",
    siteName: "NovaTech Solutions",
    title: "NovaTech Solutions | AI-Powered Software Development",
    description:
      "Transform your business with enterprise-grade AI, automation, and web solutions. 150+ projects delivered, 98% client satisfaction.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NovaTech Solutions — AI-Powered Software Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaTech Solutions | AI Software Agency",
    description:
      "Premium software development agency specializing in AI, automation, and web development.",
    images: ["/og-image.png"],
    creator: "@novatechsol",
  },
  alternates: {
    canonical: "https://novatech.solutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
