import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Wolf Detailing" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      {/* page.tsx sets body id/class from an inline script before hydration */}
      <body suppressHydrationWarning>
        <script src="/demo-form.js" async />{children}</body>
    </html>
  );
}
