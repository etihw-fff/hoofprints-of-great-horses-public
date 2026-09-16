import type { WorkNavigationItem } from "../../types/work-navigation.types";

import { WorkOrbit } from "../work-orbit/work-orbit";

type WorkNavigationMenuProps = {
  items: WorkNavigationItem[];
};

export function WorkNavigationMenu({ items }: WorkNavigationMenuProps) {
  return <WorkOrbit items={items} />;
}
