import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Inter para todo el texto general
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SkyConnect Explorer - Información de Aeropuertos",
  description: "Explora información detallada de aeropuertos internacionales con mapas y más",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>        
        {children}
      </body>
    </html>
  );
}
