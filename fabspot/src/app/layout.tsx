import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FabSpot - Top 10% Restaurants in Bangalore",
  description: "Discover the top 10% restaurants in Bangalore, curated from 50+ trusted sources. Find the best places to eat based on unbiased rankings.",
  keywords: ["restaurants", "Bangalore", "food", "dining", "best restaurants", "top restaurants"],
  openGraph: {
    title: "FabSpot - Top 10% Restaurants in Bangalore",
    description: "Discover the top 10% restaurants in Bangalore, curated from 50+ trusted sources.",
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
