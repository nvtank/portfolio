import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../styles/ribbon.css";
import "../styles/cases.css";

const inter = Inter({ subsets: ["latin", "vietnamese"], display: "swap" });
const title = "Nguyen Van Tuan Anh — Cloud/DevOps Engineer";
const description =
  "Nguyen Van Tuan Anh, Cloud/DevOps Engineer and AWS Certified Solutions Architect – Associate. Selected work in AWS, Linux, Kubernetes, AI and data engineering.";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3100",
  ),
  title: { default: title, template: "%s · Nguyen Van Tuan Anh" },
  description,
  openGraph: { title, description, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
