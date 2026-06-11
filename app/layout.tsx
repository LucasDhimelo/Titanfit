import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TITAN FIT — Forge Your Strength",
  description:
    "TITAN FIT is a modern strength & conditioning gym. Premium equipment, expert coaches, and high-energy classes built to push your limits.",
  keywords: [
    "gym",
    "fitness",
    "strength training",
    "personal trainer",
    "crossfit",
    "TITAN FIT",
  ],
  openGraph: {
    title: "TITAN FIT — Forge Your Strength",
    description:
      "Premium equipment, expert coaches, and high-energy classes built to push your limits.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${anton.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
