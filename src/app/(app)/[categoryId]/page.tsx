import { notFound } from "next/navigation";

import { WorkNavigation } from "@/features/work-navigation/components/work-navigation/work-navigation";

import { playlist } from "@/data/playlist";

type CategoryPageProps = {
  params: Promise<{
    categoryId: string;
  }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categoryId } = await params;

  const category = playlist.find((item) => item.id === categoryId);

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-[3000vh] bg-black">
      <WorkNavigation works={category.works} />
    </main>
  );
}
