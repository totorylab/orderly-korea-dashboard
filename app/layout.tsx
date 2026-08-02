import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orderly Network Korea Dashboard",
  description: "Orderly Network Korea campaigns, market price comparison, and community events.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
