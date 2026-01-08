import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BookVault - Premium E-Books Platform",
  description: "Discover thousands of e-books. Buy individually or subscribe for unlimited access.",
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
