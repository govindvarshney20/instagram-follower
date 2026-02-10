import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";

export const metadata: Metadata = {
  title: "FabSpot - Top 10% Restaurants in Bangalore",
  description: "Discover the top 10% restaurants in Bangalore, curated from 50+ trusted sources. Find the best places to eat based on unbiased rankings.",
  keywords: ["restaurants", "Bangalore", "food", "dining", "best restaurants", "top restaurants"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FabSpot",
  },
  openGraph: {
    title: "FabSpot - Top 10% Restaurants in Bangalore",
    description: "Discover the top 10% restaurants in Bangalore, curated from 50+ trusted sources.",
    type: "website",
    siteName: "FabSpot",
  },
  twitter: {
    card: "summary_large_image",
    title: "FabSpot - Top 10% Restaurants",
    description: "Discover the top 10% restaurants in your city",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icons/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icons/icon.svg" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(
                    function(registration) {
                      console.log('SW registered:', registration.scope);
                    },
                    function(err) {
                      console.log('SW registration failed:', err);
                    }
                  );
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
