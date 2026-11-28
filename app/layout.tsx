import type { Metadata } from "next";
import { Kantumruy_Pro, Noto_Sans_Khmer } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import SiteMusicPlayer from "@/components/SiteMusicPlayer";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const notoSansKhmer = Noto_Sans_Khmer({
  subsets: ["khmer", "latin"],
  variable: "--font-noto-khmer",
  display: "swap",
});

const kantumruyPro = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  variable: "--font-kantumruy",
  display: "swap",
});

export const metadata: Metadata = {
  title: "រែកខ្មែរ · Rek Khmer",
  description: "ល្បែងយុទ្ធសាស្ត្រប្រពៃណីខ្មែរ — Khmer traditional strategy board game",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="km" className={`${notoSansKhmer.variable} ${kantumruyPro.variable}`} suppressHydrationWarning>
      <body>
        <LanguageProvider>
          <ThemeProvider>
            <div className="app-shell">
              <SiteNav />
              <main>{children}</main>
              <SiteFooter />
              <SiteMusicPlayer />
            </div>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
