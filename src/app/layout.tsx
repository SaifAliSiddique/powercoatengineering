import type { Metadata } from "next";
import { Manrope, Oswald, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const display = Oswald({
  variable: "--font-display",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});
const accent = Cormorant_Garamond({
  variable: "--font-accent",
  weight: ["500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});
export const metadata: Metadata = {
  metadataBase: new URL("https://powercoatengineering.com"),
  title: {
    default: "PowerCoat Engineering | Premium Industrial Finishing",
    template: "%s | PowerCoat Engineering",
  },
  description:
    "Premium powder coating, laser cutting, metal fabrication and industrial finishing solutions in Pakistan.",
  openGraph: {
    title: "PowerCoat Engineering",
    description: "Built on Quality. Finished to Perfection.",
    type: "website",
    locale: "en_PK",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${manrope.variable} ${display.variable} ${accent.variable}`}
      >
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
