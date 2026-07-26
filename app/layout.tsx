import type { Metadata, Viewport } from "next";
import {
  Be_Vietnam_Pro,
  JetBrains_Mono,
  Playfair_Display,
} from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Nguyen Van Tuan Anh | Cloud/DevOps & Full-Stack Developer",
    template: "%s · NVT",
  },
  description:
    "Portfolio of Nguyen Van Tuan Anh — full-stack engineering, DevOps/CloudOps, AWS, Kubernetes, data, and AI.",
  keywords: [
    "Nguyen Van Tuan Anh",
    "NVT",
    "portfolio",
    "AWS",
    "Kubernetes",
    "DevOps",
    "Full-stack",
    "AI",
  ],
  openGraph: {
    title: "Nguyen Van Tuan Anh — From code to cloud",
    description:
      "Full-stack engineering, cloud-native platforms, DevOps, data, and AI.",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyen Van Tuan Anh — From code to cloud",
    description:
      "Full-stack engineering, cloud-native platforms, DevOps, data, and AI.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a271d",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${beVietnam.variable} ${jetbrains.variable}`}
    >
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
