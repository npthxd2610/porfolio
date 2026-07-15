import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio | @npthxd",
  description: "Frontend Developer & Designer — crafting aesthetic, modern web experiences with Material You design.",
  keywords: ["portfolio", "frontend developer", "designer", "material design", "web developer"],
  openGraph: {
    title: "Portfolio | @npthxd",
    description: "Frontend Developer & Designer — crafting aesthetic web experiences.",
    type: "website",
  },
};

import { ConfigProvider } from "@/components/ConfigProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ConfigProvider>
            {children}
          </ConfigProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
