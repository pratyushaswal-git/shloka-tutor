import type { Metadata } from "next";
import { Anek_Devanagari, Tiro_Devanagari_Sanskrit, Tiro_Tamil } from "next/font/google";
import "./globals.css";

const anek = Anek_Devanagari({ variable: "--font-anek", subsets: ["devanagari", "latin"] });
// Tiro was drawn for Sanskrit, so joined letters such as द्भ and ष्ण take their full forms.
const tiro = Tiro_Devanagari_Sanskrit({ variable: "--font-tiro", weight: "400", subsets: ["devanagari", "latin"] });
const tiroTamil = Tiro_Tamil({ variable: "--font-tiro-tamil", weight: "400", subsets: ["tamil"], preload: false });

export const metadata: Metadata = {
  title: "Shloka Tutor",
  description: "Learn shlokas by heart: listen, recite from memory, and see which words you missed.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anek.variable} ${tiro.variable} ${tiroTamil.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
