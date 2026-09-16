import type { Work } from "@/types/playlist-types";

import type { WorkNavigationItem } from "../../types/work-navigation.types";

import { WorkNavigationMenu } from "../work-navigation-menu/work-navigation-menu";

type WorkNavigationProps = {
  works: Work[];
};

export function WorkNavigation({ works }: WorkNavigationProps) {
  const items: WorkNavigationItem[] = works.map(({ id, title }) => ({
    id,
    title,
  }));

  return <WorkNavigationMenu items={items} />;
}
