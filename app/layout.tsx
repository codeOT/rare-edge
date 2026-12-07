import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "500", "600", "700"],
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "RareEdge Communications — Make Your Brand Matter",
  description:
    "RareEdge Communications is an integrated advertising, brand communication and marketing agency.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plex.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-base leading-relaxed text-[#241424]">{children}</body>
    </html>
  );
}
