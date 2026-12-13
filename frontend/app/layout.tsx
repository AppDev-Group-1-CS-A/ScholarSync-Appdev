import type { Metadata, Viewport } from "next";
import { IBM_Plex_Serif, Mona_Sans } from "next/font/google";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { Toaster } from "sonner";
import { ClerkProvider } from "@clerk/nextjs";

const ibmPlexSerif = IBM_Plex_Serif({
  variable: "--font-ibm-plex-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ScholarSync",
  description:
    "Your AI Study Companion. Sync your books and class PDFs to chat, summarize, and learn more effectively.",
  applicationName: "ScholarSync",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "ScholarSync",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/assets/open-book.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#663820",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('scholarsync_accent_theme');
                if (t && t !== 'brown') {
                  document.documentElement.setAttribute('data-accent-theme', t);
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body
        className={`${ibmPlexSerif.variable} ${monaSans.variable} relative font-sans antialiased flex flex-col min-h-screen overflow-x-hidden`}
      >
        <ClerkProvider>
          <ServiceWorkerRegister />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <Toaster />
        </ClerkProvider>
      </body>
    </html>
  );
}
