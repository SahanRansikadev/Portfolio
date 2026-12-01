import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sahan Ransika Kumara | Software Engineer",
  description: "Portfolio of Sahan Ransika Kumara — Software Engineering undergraduate and full-stack developer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
