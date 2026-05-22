import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkyBound Flights",
  description: "Premium flight bookings in style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-black text-white font-sans">

        {/* Navbar */}
        <nav className="bg-black border-b-2 border-yellow-400 p-6 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            
            {/* Logo + SkyBound Text */}
            <div className="flex items-center gap-3">
              <svg 
                className="w-8 h-8 text-yellow-400 rotate-[-45deg]" 
                fill="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-7.5l8 4.5z" />
              </svg>
              <h1 className="text-3xl font-black text-yellow-400 uppercase tracking-tighter italic">
                SkyBound
              </h1>
            </div>

            {/* Links */}
            <div className="space-x-8 font-black uppercase tracking-widest text-sm">
              <a href="/" className="hover:text-yellow-400 transition-colors">Search</a>
              <a href="/my-bookings" className="hover:text-yellow-400 transition-colors">My Bookings</a>
            </div>
          </div>
        </nav>

        <main className="flex-grow bg-black">
          {children}
        </main>

        <footer className="bg-zinc-950 border-t border-yellow-400/20 p-8 text-center text-yellow-600 font-bold uppercase tracking-widest text-xs">
          © 2026 SKYBOUND FLIGHT SYSTEM | PREMIUM FLIGHT BOOKING
        </footer>

      </body>
    </html>
  );
}