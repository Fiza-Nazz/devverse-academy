import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const interSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const serifDisplay = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const monoCode = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevVerse Academy — Pakistan's Premier Tech Academy",
  description:
    "Build real-world tech skills with DevVerse Academy. Live mentorship, project-based learning, and career placement across web development, AI, Python, and more.",
  keywords: [
    "DevVerse Academy",
    "Tech Academy Pakistan",
    "Web Development Course",
    "AI Course",
    "Python Course",
    "Karachi IT Academy",
  ],
  authors: [{ name: "DevVerse Academy" }],
  openGraph: {
    title: "DevVerse Academy — Pakistan's Premier Tech Academy",
    description:
      "Learn. Build. Get Hired. Pakistan's most ambitious developer academy.",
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
      className={`${interSans.variable} ${serifDisplay.variable} ${monoCode.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
