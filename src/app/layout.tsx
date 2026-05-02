import type { Metadata, Viewport } from "next";
import { Playfair_Display, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const siteUrl = "https://noveria.example.com";
const description =
  "Noveriaは、採用・営業・マーケティング領域における課題に対して、戦略設計から実行支援まで伴走し、企業の成長を支援するパートナーです。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Noveria | Potential into Growth.",
    template: "%s | Noveria",
  },
  description,
  keywords: [
    "Noveria",
    "ノヴェリア",
    "RPO",
    "採用支援",
    "営業支援",
    "マーケティング支援",
    "コンサルティング",
    "BtoB",
  ],
  authors: [{ name: "Noveria Inc." }],
  creator: "Noveria Inc.",
  publisher: "Noveria Inc.",
  icons: {
    icon: [
      { url: "/images/logo-monogram.png", type: "image/png" },
    ],
    apple: "/images/logo-monogram.png",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: "Noveria",
    title: "Noveria | Potential into Growth.",
    description,
    images: [
      {
        url: "/images/logo-square.png",
        width: 1200,
        height: 1200,
        alt: "Noveria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noveria | Potential into Growth.",
    description,
    images: ["/images/logo-square.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0E2F2A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${playfair.variable} ${notoSansJp.variable} antialiased`}
    >
      <body className="min-h-screen bg-porcelain text-graphite">
        {children}
      </body>
    </html>
  );
}
