import { categories } from "@/data/categories";

import { CategoryOrbit } from "../category-orbit/category-orbit";

const categoryItems = Object.values(categories);

export function CategoryNavigation() {
  return <CategoryOrbit items={categoryItems} />;
}
