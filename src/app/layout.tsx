import type { Metadata } from "next";
import "./globals.css";
import { MarketplaceProvider } from "@/context/MarketplaceContext";
import { AuthProvider } from "@/context/AuthContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { DisclaimerScreen } from "@/components/DisclaimerScreen";

export const metadata: Metadata = {
  title: "ALLINGO — Everything Kashmir in One Place",
  description: "Find and book hotels, houseboats, cabs, Gulmarg Gondola passes, activities, and Kashmiri dining across the valley.",
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#FDFCF8] text-[#111827] antialiased min-h-screen flex flex-col">
        <AuthProvider>
          <DisclaimerScreen />
          <SmoothScrollProvider>
            <MarketplaceProvider>
              <Header />
              <main className="flex-grow page-transition">
                {children}
              </main>
            </MarketplaceProvider>
          </SmoothScrollProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
