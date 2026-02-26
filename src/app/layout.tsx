import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bamboozle — Party Trivia Bluffing Game",
  description:
    "A real-time multiplayer trivia game where you bluff your friends. Submit fake answers, fool other players, and score points. Think Fibbage meets trivia night!",
  metadataBase: new URL("https://bamboozle.cloud"),
  openGraph: {
    title: "Bamboozle — Party Trivia Bluffing Game",
    description:
      "A real-time multiplayer trivia game where you bluff your friends. Submit fake answers, fool other players, and score points.",
    url: "https://bamboozle.cloud",
    siteName: "Bamboozle",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bamboozle — Party Trivia Bluffing Game",
    description:
      "A real-time multiplayer trivia game where you bluff your friends.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
