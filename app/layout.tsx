import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MMS Travel | Plan Your Perfect Zimbabwe Adventure",
  description: "Plan a personalized Zimbabwe trip in under 3 minutes. Build custom safari, family and honeymoon itineraries across Victoria Falls, Hwange and Lake Kariba with live pricing and exact quotes.",
  keywords: ["Zimbabwe travel planner", "Victoria Falls safari", "Hwange National Park tours", "Lake Kariba holidays", "personalized Zimbabwe itinerary", "Zimbabwe adventure trips"],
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

