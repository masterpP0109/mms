import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MMS | Cinematic Experiences Crafted in Victoria Falls",
  description: "Premium destination weddings, luxury elopements, and corporate event production in Victoria Falls. We craft unforgettable cinematic memories.",
  keywords: ["Victoria Falls weddings", "corporate event production Africa", "luxury elopements Zimbabwe", "MMS cinematic experiences", "travel events Victoria Falls"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col bg-[#050507] text-[#f3f4f6]">
        {children}
      </body>
    </html>
  );
}

