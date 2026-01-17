import type { Metadata } from "next";
import { Roboto_Slab, Open_Sans } from "next/font/google";
import "./globals.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
  weight: ["400", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Autofficina Supermario e Roberto | Officina Meccanica Genova Pra'",
  description: "Riparazioni meccaniche, diagnosi elettronica e tagliandi a Genova Pra'. Officina di fiducia con oltre 30 anni di esperienza. Chiama 010 660244",
  keywords: "officina pra, meccanico genova ponente, autofficina genova, riparazione auto pra, tagliando auto genova",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${robotoSlab.variable} ${openSans.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
