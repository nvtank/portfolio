import type { Metadata } from "next";
import { DesignSystemContent } from "@/components/sections/DesignSystemContent";

export const metadata: Metadata = {
  title: "Design system",
  description:
    "Typography, color, and motion foundations for Nguyen Van Tuan Anh’s portfolio.",
};

export default function DesignSystemPage() {
  return <DesignSystemContent />;
}
