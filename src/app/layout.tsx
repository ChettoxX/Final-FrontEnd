import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}

export const metadata: Metadata = {
  title: "Final de cosas de Ricardo y Mortirio",
  description: "Peña de Ricardo y Mortirio",
};