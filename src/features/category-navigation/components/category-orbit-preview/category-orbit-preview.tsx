import type { Route } from "next";

import type { CategoryInfo } from "@/types/playlist-types";

import Image from "next/image";
import Link from "next/link";

type CategoryOrbitPreviewProps = {
  item: CategoryInfo;
};

export function CategoryOrbitPreview({ item }: CategoryOrbitPreviewProps) {
  const href = `/${item.id}` as Route;

  return (
    <Link href={href} className="relative block size-full">
      <Image
        fill
        src={item.image}
        alt={item.title}
        sizes="(max-width: 282px) calc(100vw - 2rem), 250px"
        loading="eager"
        placeholder="blur"
        draggable={false}
        className="object-cover select-none"
      />
    </Link>
  );
}
