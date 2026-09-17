import type { Viewport } from "next";

import { CategoryNavigation } from "@/features/category-navigation/components/category-navigation/category-navigation";

export const viewport: Viewport = {
  themeColor: "#eaeaea",
};

export default function HomePage() {
  return (
    <main data-page-theme="light" className="h-svh overflow-hidden bg-[#eaeaea]">
      <CategoryNavigation />
    </main>
  );
}
