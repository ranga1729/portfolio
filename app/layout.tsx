import type { Metadata } from "next";
import { Geist, Geist_Mono, Host_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PersonJsonLd from "@/components/person-json-ld";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@next/third-parties/google";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rangamudunkotuwa.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ranga Mudunkotuwa | Full-Stack Software Engineer & ICT Tutor",
    template: "%s | Ranga Mudunkotuwa",
  },
  verification: {
    google: "xhtBNQ1Po2QwT9_5OeQVYZY55qvSNyIDl67J1HEZFvs",
  },
  description:
    "Portfolio of Ranga Mudunkotuwa (DMRB Mudunkotuwa), a Full-Stack Software Engineer and G.C.E. O/L ICT Tutor in Sri Lanka specializing in ASP.NET Core, React, Next.js, and production AI systems.",
  keywords: [
    "Ranga Mudunkotuwa",
    "Ranga Bandara",
    "Ranga Bandara Mudunkotuwa",
    "ranga1729",
    "DMRB Mudunkotuwa",
    "Full-Stack Software Engineer Sri Lanka",
    "ASP.NET Core Developer",
    "Next.js Developer",
    "AI Engineer",
    "ICT Tutor Sri Lanka",
    "ICT Class",
    "O/L ICT Class",
    "Homagama ICT Class",
  ],
  authors: [{ name: "Ranga Mudunkotuwa", url: SITE_URL }],
  creator: "Ranga Mudunkotuwa",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Ranga",
    lastName: "Mudunkotuwa",
    username: "ranga1729",
    title: "Ranga Mudunkotuwa | Full-Stack Software Engineer & ICT Tutor",
    description:
      "Full-Stack Software Engineer and ICT Tutor in Sri Lanka specializing in ASP.NET Core, React/Next.js, and production AI integrations.",
    url: SITE_URL,
    siteName: "Ranga Mudunkotuwa",
    images: [
      {
        url: "/images/profile_seo.jpg",
        width: 1200,
        height: 630,
        alt: "Ranga Mudunkotuwa - Full-Stack Software Engineer & ICT Tutor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ranga Mudunkotuwa | Full-Stack Software Engineer & ICT Tutor",
    description:
      "Full-Stack Software Engineer and ICT Tutor specializing in ASP.NET Core, React/Next.js, and production AI integrations.",
    images: ["/images/profile_seo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${hostGrotesk.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground items-center justify-center">
        <PersonJsonLd />
        <Header />
        {children}
        <Footer />
        <SpeedInsights />
        <Analytics />
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
