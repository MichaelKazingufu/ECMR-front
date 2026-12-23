import type { Metadata } from "next";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { SidebarConfigProvider } from "@/contexts/sidebar-context";
import { inter } from "@/lib/fonts";
import StoreProvider from "./providers";
import NextTopLoader from "nextjs-toploader"
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Mobile Car Wash Express | Le lavage auto vient à vous",
  description: "Commandez votre lavage auto depuis l'application et suivez votre laveur jusqu'à votre adresse.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} antialiased`}>
      <body className={inter.className}>
          <ThemeProvider defaultTheme="system" storageKey="nextjs-ui-theme">
            <SidebarConfigProvider>
              <StoreProvider>
                <NextTopLoader showSpinner={false} />
                {children}
                <Toaster/>
              </StoreProvider>
            </SidebarConfigProvider>
          </ThemeProvider>
      </body>
    </html>
  );
}
