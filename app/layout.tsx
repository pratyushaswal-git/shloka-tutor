import type { Metadata } from "next";
import {
  Anek_Devanagari,
  Noto_Serif_Gujarati,
  Noto_Serif_Malayalam,
  Noto_Serif_Oriya,
  Tiro_Bangla,
  Tiro_Devanagari_Sanskrit,
  Tiro_Gurmukhi,
  Tiro_Kannada,
  Tiro_Tamil,
  Tiro_Telugu,
} from "next/font/google";
import "./globals.css";

const anek = Anek_Devanagari({ variable: "--font-anek", subsets: ["devanagari", "latin"] });
// Tiro was drawn for Sanskrit, so joined letters such as द्भ and ष्ण take their full forms.
const tiro = Tiro_Devanagari_Sanskrit({ variable: "--font-tiro", weight: "400", subsets: ["devanagari", "latin"] });
const tiroTamil = Tiro_Tamil({ variable: "--font-tiro-tamil", weight: "400", subsets: ["tamil"], preload: false });
// The browser fetches these only when a page shows their letters.
const bengali = Tiro_Bangla({ variable: "--font-bengali", weight: "400", subsets: ["bengali"], preload: false });
const gurmukhi = Tiro_Gurmukhi({ variable: "--font-gurmukhi", weight: "400", subsets: ["gurmukhi"], preload: false });
const kannada = Tiro_Kannada({ variable: "--font-kannada", weight: "400", subsets: ["kannada"], preload: false });
const telugu = Tiro_Telugu({ variable: "--font-telugu", weight: "400", subsets: ["telugu"], preload: false });
const gujarati = Noto_Serif_Gujarati({ variable: "--font-gujarati", subsets: ["gujarati"], preload: false });
const malayalam = Noto_Serif_Malayalam({ variable: "--font-malayalam", subsets: ["malayalam"], preload: false });
const odia = Noto_Serif_Oriya({ variable: "--font-odia", subsets: ["oriya"], preload: false });

const fonts = [anek, tiro, tiroTamil, bengali, gurmukhi, kannada, telugu, gujarati, malayalam, odia];

export const metadata: Metadata = {
  // Link previews need full addresses.
  metadataBase: new URL("https://shloka-tutor.vercel.app"),
  openGraph: { siteName: "Shloka Tutor", type: "website" },
  title: "Shloka Tutor",
  description: "Learn shlokas by heart: listen, recite from memory, and see which words you missed.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fonts.map((f) => f.variable).join(" ")}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
