import type { Metadata, Viewport } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/source-sans-3/wght.css";
import { SiteChrome } from "./components/site-chrome";
import { LangProvider } from "./i18n";
import "./globals.css";

/* Manrope (headings) + Source Sans 3 (body). Noto Sans Arabic for AR UI. */
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-arabic-fallback",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Diamond Star Group",
    template: "%s | Diamond Star Group",
  },
  description:
    "Discover products, industrial capabilities and business solutions across recycling, engineering, materials trading, technology, real estate, fragrances and food.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#05192d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${arabic.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full overflow-x-clip antialiased">
        <LangProvider>
          <SiteChrome>{children}</SiteChrome>
        </LangProvider>
      </body>
    </html>
  );
}
