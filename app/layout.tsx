import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevSpace Technologies | Design. Build. Grow.",
  description: "Full-service web design, app development, SEO and digital marketing agency.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
