import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/lib/languageContext";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatPopup } from "@/components/ChatPopup";

export const fontHeading = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  fallback: ["ui-serif", "Georgia", "Times New Roman", "serif"],
});

export const fontSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});


export const metadata: Metadata = {
  title: "AqroSnG - Azərbaycanda Kənd Təsərrürafı Texnologiyası",
  description: "AqroSeq + AqroGPT: Peyk məlumatları və süni intellekt ilə kənd təsərrüfatı idarəetməsi.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" className="scroll-smooth" suppressHydrationWarning>
      <body className={cn(fontSans.variable, fontHeading.variable, "antialiased font-sans bg-background text-foreground")}>
        <LanguageProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <ChatPopup />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
