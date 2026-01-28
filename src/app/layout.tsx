import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { KoHo } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site.config";

const koho = KoHo({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-koho",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
};

// Check if Clerk is properly configured
const isClerkConfigured =
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
  !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes("placeholder");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = (
    <html lang={siteConfig.defaultLocale} className={koho.variable}>
      <head>
        {/* Supermercado One for display headings */}
        <link
          href="https://fonts.googleapis.com/css2?family=Supermercado+One&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-display: 'Supermercado One', cursive;
          }
          h1, h2, h3, .font-display {
            font-family: var(--font-display);
          }
        `}</style>
      </head>
      <body className={`${koho.className} antialiased`}>
        {children}
      </body>
    </html>
  );

  // Only wrap with ClerkProvider if properly configured
  if (isClerkConfigured) {
    return <ClerkProvider>{content}</ClerkProvider>;
  }

  return content;
}
