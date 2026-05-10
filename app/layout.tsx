import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import "./globals.css";

/* ── Fonts ──────────────────────────────────────────────────── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

/* ── Metadata ───────────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL("https://calmiro.com"),
  title: {
    default: "Calmiro — Online Therapy with Bhumika MU",
    template: "%s | Calmiro",
  },
  description:
    "A safe, private space for online therapy and emotional wellbeing counselling with Bhumika MU. Book a one-on-one session today — confidential, compassionate, and judgment-free.",
  icons: {
    icon: "/icon1.png",
  },
  keywords: [
  "online therapy",
  "mental health counselling",
  "emotional wellbeing",
  "anxiety support",
  "depression counselling",
  "confidential therapy",
  "Bhumika MU",
  "Calmiro",
  ],
  authors: [{ name: "Bhumika MU" }],
  openGraph: {
    type: "website",
    url: "https://calmiro.com",
    siteName: "Calmiro",
    title: "Calmiro — Online Therapy with Bhumika MU",
    description:
      "A safe, private space for online therapy and emotional wellbeing counselling. Confidential, compassionate, judgment-free.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Calmiro — Online Therapy with Bhumika MU",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calmiro — Online Therapy with Bhumika MU",
    description:
      "A safe, private space for online therapy and emotional wellbeing counselling.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

/* ── JSON-LD schema ─────────────────────────────────────────── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Calmiro",
  description:
    "Online therapy and emotional wellbeing counselling by Bhumika MU. A safe, private, judgment-free space for mental health support.",
  url: "https://calmiro.com",
  serviceType: [
    "Online Therapy",
    "Mental Health Counselling",
    "Emotional Wellbeing Counselling",
  ],
  provider: {
    "@type": "Person",
    name: "Bhumika MU",
    jobTitle: "Therapist & Counsellor",
  },
  areaServed: "Online",
  availableLanguage: "English",
  priceRange: "$$",
};

/* ── Root layout ────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="bg-ivory-100 text-ink-900 antialiased" suppressHydrationWarning>
        {children}
        <SpeedInsights />
        {/* JSON-LD via next/script — avoids hydration mismatch from browser extensions */}
        <Script
          id="json-ld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
