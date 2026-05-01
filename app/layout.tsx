import type { Metadata } from "next";
import "./globals.css";

// TODO: Update title and description with your own name and role
export const metadata: Metadata = {
  title: "Your Name | Product Manager",
  description: "Personal Resume Website",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
