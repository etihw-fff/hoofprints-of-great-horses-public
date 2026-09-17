import type { Viewport } from "next";

import { notFound } from "next/navigation";

import { WorkViewer } from "@/features/work-viewer/components/work-viewer/work-viewer";

import { playlist } from "@/data/playlist";

type CategoryPageProps = {
  params: Promise<{
    categoryId: string;
  }>;
};

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: "#000000",
};

export function generateStaticParams() {
  return playlist.map(({ id }) => ({
    categoryId: id,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categoryId } = await params;

  const category = playlist.find((item) => item.id === categoryId);

  if (!category) {
    notFound();
  }

  return (
    <main data-page-theme="dark" className="min-h-svh bg-black md:min-h-[3000vh]">
      <WorkViewer works={category.works} />
    </main>
  );
}
