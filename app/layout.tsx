import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "vietnamese"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Nguyễn Văn Tuấn Anh | Cloud/DevOps & Full-Stack Developer",
    template: "%s · NVT",
  },
  description: "Portfolio của Nguyễn Văn Tuấn Anh về Full-stack Engineering, DevOps/CloudOps, AWS, Kubernetes, Data và AI.",
  keywords: ["Nguyen Van Tuan Anh", "NVT", "portfolio", "AWS", "Kubernetes", "DevOps", "Full-stack", "AI"],
  openGraph: {
    title: "Nguyễn Văn Tuấn Anh — From code to cloud",
    description: "Full-stack engineering, cloud-native platforms, DevOps, data, and AI.",
    locale: "vi_VN",
    alternateLocale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyễn Văn Tuấn Anh — From code to cloud",
    description: "Full-stack engineering, cloud-native platforms, DevOps, data, and AI.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a271d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
