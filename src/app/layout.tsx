import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CineInsight — AI Movie Intelligence",
  description:
    "Enter any IMDb movie ID to instantly get AI-powered audience sentiment, cast details, ratings, and cinematic insights.",
  keywords: ["movies", "IMDb", "AI", "sentiment analysis", "film reviews"],
  openGraph: {
    title: "CineInsight — AI Movie Intelligence",
    description: "AI-powered movie insights from any IMDb ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
