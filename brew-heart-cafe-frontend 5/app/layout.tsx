import type { Metadata } from "next";
import { CafeProvider } from "@/components/cafe-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import ChatWidget from "@/components/chat-widget"; // 👈 Capitalized component name, lowercase file path

export const metadata: Metadata = {
  title: "Brew Heart Cafe | Good Coffee, Great Moments",
  description: "A neighbourhood cafe with a little extra heart.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#fffdf9] text-[#21150f] antialiased">
        <CafeProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <ChatWidget /> {/* 👈 Capitalized tag name without .tsx */}
        </CafeProvider>
      </body>
    </html>
  );
}
