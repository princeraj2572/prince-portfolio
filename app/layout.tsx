import type { Metadata } from "next";
import { Inria_Serif, Inter } from "next/font/google";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { name } from "@/lib/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--sans" });
const serif = Inria_Serif({
  subsets: ["latin"],
  weight: "700",
  style: ["normal", "italic"],
  variable: "--serif",
});

export const metadata: Metadata = {
  title: { default: `${name} | AI and web development`, template: `%s | ${name}` },
  description:
    "Prince Raj is a final-year computer science student from Ranchi working in computer vision, NLP, AI agents and web development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
