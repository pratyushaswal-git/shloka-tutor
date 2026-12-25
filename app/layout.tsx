import type { Metadata } from "next";
import { Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const devanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
});

export const metadata: Metadata = {
  title: "Shloka Tutor",
  description: "Learn shlokas by heart: listen, recite from memory, and see which words you missed.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={devanagari.variable}>
      <body>{children}</body>
    </html>
  );
}
