import type { Metadata, Viewport } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { CompactFooter, Footer } from "@/components/layout/Footer";
import { FooterSwitch } from "@/components/layout/FooterSwitch";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { introBootScript } from "@/lib/introScript";
import { site } from "@/content/site";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Farm Out · Customer support teams in Prishtina",
    template: "%s · Farm Out",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#122423",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lora.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Preloader />
        <SmoothScroll>
        <a
          href="#main"
          className="sr-only z-[60] rounded bg-green-900 px-4 py-3 text-sand-100 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <FooterSwitch full={<Footer />} compact={<CompactFooter />} />
        <ScrollToTopButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
