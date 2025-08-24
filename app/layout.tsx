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
  title: "DevEdify | Learn Web Development, DevOps, Design & Django Online",
  description: "DevEdify helps college students gain industry-ready skills with live, interactive courses in web development, devops, design, django, and more. Join today and build real-world projects.",
  keywords: "learn web development online, devops courses for beginners, design courses for college students, online tech mentorship, django training, react courses, next.js training, ui ux design, college programming courses",
  authors: [{ name: "DevEdify Team" }],
  creator: "DevEdify",
  publisher: "DevEdify",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://devedify.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "DevEdify | Learn Web Development, DevOps, Design & Django Online",
    description: "DevEdify helps college students gain industry-ready skills with live, interactive courses in web development, devops, design, django, and more. Join today and build real-world projects.",
    url: 'https://devedify.com',
    siteName: 'DevEdify',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'DevEdify - Interactive Tech Courses for College Students',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "DevEdify | Learn Web Development, DevOps, Design & Django Online",
    description: "DevEdify helps college students gain industry-ready skills with live, interactive courses in web development, devops, design, django, and more.",
    creator: '@devedify',
    images: ['/twitter-image.png'],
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
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
  category: 'education',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
