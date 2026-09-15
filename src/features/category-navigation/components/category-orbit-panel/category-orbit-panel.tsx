import type { Route } from "next";

import type { CategoryInfo } from "@/types/playlist-types";

import Image from "next/image";
import Link from "next/link";

type CategoryOrbitPanelProps = {
  item: CategoryInfo;
  eager?: boolean;
};

export function CategoryOrbitPanel({ item, eager = false }: CategoryOrbitPanelProps) {
  const href = `/${item.id}` as Route;

  return (
    <Link href={href} className="relative block size-full">
      <Image
        fill
        src={item.image}
        alt={item.title}
        sizes="100px"
        loading={eager ? "eager" : "lazy"}
        placeholder="blur"
        draggable={false}
        className="object-cover select-none"
      />
    </Link>
  );
}
