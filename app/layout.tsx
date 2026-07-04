import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GradientBackground } from "@/components/GradientBackground";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noxiqo.com"),
  title: {
    default: "Noxiqo | Premium Digital Solutions Agency",
    template: "%s"
  },
  description:
    "Noxiqo builds premium websites, e-commerce stores, digital marketing systems, branding, and automation solutions for modern businesses.",
  keywords: [
    "Noxiqo",
    "tech agency",
    "digital solutions agency",
    "website development",
    "e-commerce development",
    "digital marketing agency",
    "social media management",
    "branding agency",
    "business automation",
    "web design",
    "app development",
    "SEO",
    "online business growth"
  ],
  openGraph: {
    title: "Noxiqo | Premium Digital Solutions Agency",
    description:
      "Noxiqo builds premium websites, e-commerce stores, marketing systems, branding, and automation for modern businesses.",
    url: "https://noxiqo.com",
    siteName: "Noxiqo",
    type: "website",
    images: [
      {
        url: "/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "Noxiqo premium digital solutions agency"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Noxiqo | Premium Digital Solutions Agency",
    description:
      "Premium websites, e-commerce stores, digital marketing systems, branding, and automation solutions."
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.svg", type: "image/svg+xml" }]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <GradientBackground />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
