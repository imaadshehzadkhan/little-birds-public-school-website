import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Little Buds Public School | Palpora, Pattan, J&K",
  description:
    "Little Buds Public School (LBPS) – Nurturing young minds and building bright futures in Palpora, Pattan, Jammu & Kashmir. Admissions open for 2025–26.",
  keywords: [
    "Little Buds Public School",
    "LBPS",
    "Palpora Pattan",
    "School Jammu Kashmir",
    "LBPS Admission",
  ],
  openGraph: {
    title: "Little Buds Public School | Palpora, Pattan",
    description: "Nurturing young minds and building bright futures.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Poppins:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
