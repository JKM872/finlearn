import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import { AuthProvider } from "@/contexts/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FinLearn - Nauka Finansów i Bankowości",
  description: "Kompleksowa platforma edukacyjna dla studentów bankowości, finansów cyfrowych i księgowości. Ucz się efektywnie z algorytmem spaced repetition.",
  keywords: ["finanse", "bankowość", "księgowość", "nauka", "edukacja", "spaced repetition", "fiszki"],
  icons: {
    apple: "/icon-192.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "FinLearn",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
        <ServiceWorkerRegistration />
        <div className="flex min-h-screen">
          {/* Desktop sidebar - hidden on mobile */}
          <div className="hidden md:block">
            <Sidebar />
          </div>
          
          {/* Main content */}
          <main className="flex-1 md:ml-64 p-4 md:p-8 pb-24 md:pb-8">
            {children}
          </main>
          
          {/* Mobile navigation - visible only on mobile */}
          <MobileNav />
        </div>
        </AuthProvider>
      </body>
    </html>
  );
}
