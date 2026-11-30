import type { Metadata } from "next";
import { CafeProvider } from "@/components/cafe-provider";
import ChatWidget from "@/components/chat-widget";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brew-heart Cafe | Coffee, conversations & thoda sa sukoon",
  description: "A warm little cafe for slow mornings, fresh bakes and good coffee.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <CafeProvider>
          {children}
          <ChatWidget />
        </CafeProvider>
      </body>
    </html>
  );
}
