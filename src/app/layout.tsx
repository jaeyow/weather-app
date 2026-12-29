import type { Metadata, Viewport } from "next";
import { UnitProvider } from "@/components/UnitProvider";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Weather App",
  description: "Current weather conditions for popular cities",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-900 antialiased">
        <UnitProvider>
          <FavoritesProvider>{children}</FavoritesProvider>
        </UnitProvider>
      </body>
    </html>
  );
}