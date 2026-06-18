import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Setup Font Inter
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alleandro Sheva - Portfolio",
  description: "Personal Branding Web Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}