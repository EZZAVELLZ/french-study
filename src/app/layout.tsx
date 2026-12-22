import type { Metadata } from "next";
import "./globals.css";
import { AppNav } from "@/components/AppNav";

export const metadata: Metadata = {
  title: "Ezra's French study",
  description: "Weekly French vocabulary, grammar and listening practice.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <AppNav />
          {children}
        </div>
      </body>
    </html>
  );
}
