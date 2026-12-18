import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import { empresa } from "../data/empresa";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: empresa.nome,
  description:
    "Consultoria e assessoria contábil para empresas e pessoas físicas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${playfair.variable} ${manrope.variable}`}>
        {children}
      </body>
    </html>
  );
}