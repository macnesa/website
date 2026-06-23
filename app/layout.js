import { Geist, Geist_Mono } from "next/font/google";
import PageTransitionProvider from "@/components/layout/PageTransition";
import { siteIdentity } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: `${siteIdentity.name} — ${siteIdentity.role}`,
  description:
    "Web developer working across business websites, frontend implementation, inquiry flow, SEO, deployment, and production web operations.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4efe5",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <PageTransitionProvider>{children}</PageTransitionProvider>
      </body>
    </html>
  );
}
