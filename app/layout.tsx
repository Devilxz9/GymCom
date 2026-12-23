import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import DumbellmanQuickLink from "./components/dumbellman-quick-link";
import RouteVideoCleanup from "./components/route-video-cleanup";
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
  title: "GymCom — Find your pace",
  description:
    "A little stronger, every day. Find the workout path that fits where you are and where you want to go.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RouteVideoCleanup>
          {children}
          <DumbellmanQuickLink />
        </RouteVideoCleanup>
      </body>
    </html>
  );
}
