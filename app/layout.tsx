import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import JsonLd from "@/components/JsonLd";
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
  metadataBase: new URL("https://calmiro.in"),
  alternates: { canonical: "/" },
  title: {
    default: "Online Therapy in India with Bhumika MU | Calmiro",
    template: "%s | Calmiro",
  },
  description:
    "Private online therapy in India with psychologist Bhumika MU. One-on-one video sessions that are confidential, compassionate and judgment-free.",
  icons: {
    icon: "/icon1.png",
  },
  keywords: [
  "online therapy",
  "online therapy India",
  "online therapist India",
  "online counselling",
  "online psychologist consultation",
  "psychologist for anxiety",
  "therapist for depression and anxiety",
  "relationship counselling online",
  "couples counselling online India",
  "LGBTQ+ friendly therapist India",
  "burnout therapy",
  "anxiety support",
  "depression counselling",
  "mental health counselling",
  "emotional wellbeing",
  "confidential therapy",
  "Bhumika MU",
  "Calmiro",
  ],
  authors: [{ name: "Bhumika MU" }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Calmiro",
    locale: "en_IN",
    title: "Calmiro — Online Therapy with Bhumika MU",
    description:
      "A safe, private space for online therapy and emotional wellbeing counselling. Confidential, compassionate, judgment-free.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Calmiro — Online Therapy with Bhumika MU",
    description:
      "A safe, private space for online therapy and emotional wellbeing counselling.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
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
        <JsonLd />
      </body>
    </html>
  );
}
