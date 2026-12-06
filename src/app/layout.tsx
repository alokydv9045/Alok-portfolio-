import type { Metadata } from "next";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import FloatingContact from "@/components/FloatingContact";
import Script from "next/script";
import SmoothScrolling from "@/components/SmoothScrolling";
import { Analytics } from "@vercel/analytics/next";
import { MotionConfig } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://alokyadav.me";
const siteTitle = "Alok Yadav | Full Stack Developer & Startup Builder";
const siteDescription =
  "Alok Yadav is a Full Stack Developer and Startup Builder from India. He builds scalable web apps, intelligent software systems, and real-world digital products using React, Next.js, Node.js, and MongoDB.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Alok Yadav",
  },
  description: siteDescription,
  keywords: [
    "Alok Yadav",
    "Alok Yadav developer",
    "Alok Yadav Bareilly",
    "Alok Yadav Invertis",
    "Alok Yadav portfolio",
    "alokyadav.me",
    "Alok Yadav full stack developer India",
    "Alok Yadav BCA",
    "Alok Yadav GitHub",
    "Alok Yadav React developer",
    "Alok Yadav Node.js",
    "Alok Yadav startup builder",
    "Alok Yadav web developer",
    "Alok Yadav software engineer",
    "Alok Yadav TravelDekho",
    "Alok Yadav Invertis University",
    "Alok Yadav MERN stack",
    "Alok Yadav freelance developer",
    "hire Alok Yadav",
    "Alok Yadav projects",
    "Alok developer Bareilly",
    "Full Stack Developer",
    "Startup Builder",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MongoDB",
    "Web Developer India",
    "Software Engineer",
    "Tech Associate",
    "Invertis Innovation",
    "Portfolio",
    "JavaScript Developer",
    "TypeScript Developer",
  ],
  authors: [{ name: "Alok Yadav", url: siteUrl }],
  creator: "Alok Yadav",
  publisher: "Alok Yadav",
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
    url: siteUrl,
    siteName: "Alok Yadav Portfolio",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/alok-2.jpeg`,
        width: 1200,
        height: 630,
        alt: "Alok Yadav – Full Stack Developer & Startup Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@alokyadav",
    images: [`${siteUrl}/alok-2.jpeg`],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
    shortcut: "/favicon.png",
  },
  category: "technology",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alok Yadav",
  url: siteUrl,
  image: `${siteUrl}/alok-2.jpeg`,
  jobTitle: "Full Stack Developer & Startup Builder",
  worksFor: {
    "@type": "Organization",
    name: "Invertis Innovation & Incubation",
  },
  sameAs: [
    "https://github.com/alokydv9045",
    "https://www.linkedin.com/in/alok-yadav-906920292/",
    "https://leetcode.com/u/alokyadav9045/",
    "https://twitter.com/alokyadav",
    "mailto:ay381891@gmail.com",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "TypeScript",
    "Full Stack Development",
    "Startup Building",
  ],
  description: siteDescription,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Alok Yadav Portfolio",
  url: siteUrl,
  description: siteDescription,
  author: {
    "@type": "Person",
    name: "Alok Yadav",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/projects?search={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": siteUrl
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#0A101E" />
        <meta name="color-scheme" content="dark" />
        <meta name="geo.region" content="IN" />
        <meta name="geo.country" content="India" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />
        <meta name="google-site-verification" content="YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE" />
        <link rel="manifest" href="/manifest.webmanifest" />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Script
          id="schema-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Script
          id="schema-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <noscript>
          <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#0A101E', color: 'white' }}>
            <h1>Alok Yadav - Full Stack Developer & Startup Builder</h1>
            <p>Welcome to the portfolio of Alok Yadav, a Full Stack Developer from Bareilly, India. I build scalable web applications, intelligent software systems, and real-world digital products using React, Next.js, Node.js, and MongoDB.</p>
            <p>Please enable JavaScript to view the full interactive portfolio experience.</p>
            <ul>
              <li><a href="/about">About Alok Yadav</a></li>
              <li><a href="/projects">Projects by Alok Yadav</a></li>
              <li><a href="/skills">Alok Yadav's Skills</a></li>
              <li><a href="/contact">Contact Alok Yadav</a></li>
            </ul>
          </div>
        </noscript>
        <SmoothScrolling>
          <MotionConfig reducedMotion="user">
            <TooltipProvider>
              {children}
            </TooltipProvider>
          </MotionConfig>
        </SmoothScrolling>
        <FloatingContact />
        <Toaster position="bottom-right" />
        <Analytics />
      </body>
    </html>
  );
}
