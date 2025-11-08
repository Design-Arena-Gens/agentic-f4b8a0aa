import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PSP Platform - Payment Service Provider",
  description: "Transfer fiat and cryptocurrency seamlessly",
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
