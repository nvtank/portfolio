import type { Metadata } from "next";
import { DesignSystemContent } from "@/components/sections/DesignSystemContent";

export const metadata: Metadata = {
  title: "Design system",
  description:
    "Bilingual design foundations for Nguyen Van Tuan Anh's digital ecosystem.",
};

export default function DesignSystemPage() {
  return <DesignSystemContent />;
}
