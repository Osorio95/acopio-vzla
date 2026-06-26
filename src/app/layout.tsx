import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Acopio Venezuela",
  description: "Provider-neutral map pin scaffold for locating collection points.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
