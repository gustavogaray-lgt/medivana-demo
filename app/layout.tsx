import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crescendo Demo Suite",
  description: "Internal vertical demo suite for Crescendo sales team.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
