import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GeoSense — Pakistan RS & GIS Monitor",
  description: "Real-time satellite remote sensing: crop fire detection & air quality monitoring for Punjab, Pakistan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
