import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bulk Image Converter - WebP & JPEG Optimizer",
  description: "Convert and optimize images to WebP and JPEG formats with 5:4 aspect ratio. Perfect for Key Highlights sections. Fast, client-side processing with batch download.",
  keywords: ["image converter", "webp converter", "jpeg optimizer", "bulk image processing", "5:4 aspect ratio", "image optimization"],
  authors: [{ name: "Image Converter" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#8b5cf6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
