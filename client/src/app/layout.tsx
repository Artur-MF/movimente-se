import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { initializeTheme, themeColors } from "@/data/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
};

export const viewport: Viewport = {
  themeColor: themeColors.light,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
