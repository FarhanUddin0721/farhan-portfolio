import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/animations/smooth-scroll";
import Preloader from "@/components/animations/preloader";
import ThemeProvider from "@/components/providers/theme-provider";
import StarField from "@/components/backgrounds/star-field";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Farhan Uddin | Developer & Computer Science Student",
  description:
    "The personal portfolio of Farhan Uddin, a Computer Science and Engineering student exploring full-stack development, software engineering, and data science.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Preloader />
          <StarField />
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
