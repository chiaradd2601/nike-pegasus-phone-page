import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pegasus 43",
  description: "Pagina prodotto phone-first della Pegasus 43, con taglie e disponibilità dal file delle scorte.",
  // Lets the speed-budget check confirm it is measuring the commit that was just deployed.
  other: { "deploy-commit": process.env.VERCEL_GIT_COMMIT_SHA ?? "local" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={geistSans.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
