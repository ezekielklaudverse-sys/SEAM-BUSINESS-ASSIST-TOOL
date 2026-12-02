import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seam — Your business, always answered",
  description: "Seam turns your business knowledge into helpful AI customer support.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
