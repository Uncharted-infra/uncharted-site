import type { Metadata } from "next";
import { SiteChrome } from "@/components/site/site-chrome";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { default: "Uncharted", template: "%s · Uncharted" },
  description: "The platform for independent sweet shops — orders, inventory, and flavor insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(fontVariables, "font-sans")}>
      <body className="flex min-h-screen flex-col antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
