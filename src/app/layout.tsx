import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LinkCraft - Your Professional Quest Starts Here",
  description:
    "The professional network for champions, warlocks, and thought leaders of Azeroth. Generate your character sheet. Join the Alliance. Synergize your DPS.",
  openGraph: {
    title: "LinkCraft - Your Professional Quest Starts Here",
    description:
      "LinkedIn but make it Warcraft. Generate your fantasy character sheet from your real job title.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LinkCraft - Your Professional Quest Starts Here",
    description:
      "LinkedIn but make it Warcraft. Generate your fantasy character sheet from your real job title.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cinzel.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
