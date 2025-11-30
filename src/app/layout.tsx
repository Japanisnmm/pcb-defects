import type { Metadata } from "next";
import "./globals.css";
import NavigationMenu from "@/components/Header/Navigation";
import { ResponsiveProvider } from "@/provider/responsive-provider";
import { Work_Sans } from "next/font/google";
import { Toaster } from "sonner";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "RedBanana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${workSans.variable} antialiased`}>
        <ResponsiveProvider>
          <NavigationMenu />
          {children}
          <Toaster richColors position="top-right" />
        </ResponsiveProvider>
      </body>
    </html>
  );
}
