// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/navbat";
import { AudioPlayerProvider } from "@/components/ui/AudioPlayerContext";
import MusicPlayer from "@/components/ui/MusicPlayer";
import { AudioErrorBoundary } from "@/components/ui/AudioErrorBoundary";

// Font configurations
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata - server side only
export const metadata: Metadata = {
  title: "SoundScape - Music Streaming",
  description: "Discover and stream millions of songs from iTunes",
};

// ClientWrapper component for client-side functionality
function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AudioPlayerProvider>
      <Navbar />
      {children}
      <AudioErrorBoundary>
        <MusicPlayer />
      </AudioErrorBoundary>
    </AudioPlayerProvider>
  );
}

// RootLayout - server component
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}