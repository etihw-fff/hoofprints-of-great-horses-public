import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import type { WorkNavigationItem } from "../../types/work-navigation.types";

import { WorkOrbit } from "./work-orbit";

const defaultItems: WorkNavigationItem[] = [
  {
    id: "work-01",
    title: "SILENT BLOOM",
  },
  {
    id: "work-02",
    title: "TIN VESSEL",
  },
  {
    id: "work-03",
    title: "IRIS STUDY",
  },
  {
    id: "work-04",
    title: "THE OBSERVER",
  },
  {
    id: "work-05",
    title: "SOFT STATIC",
  },
  {
    id: "work-06",
    title: "BLUE DESCENT",
  },
  {
    id: "work-07",
    title: "STILL LIFE NO.7",
  },
  {
    id: "work-08",
    title: "NAPE",
  },
  {
    id: "work-09",
    title: "VOLTAGE",
  },
  {
    id: "work-10",
    title: "DISTANT WALL",
  },
  {
    id: "work-11",
    title: "AFTER IMAGE",
  },
  {
    id: "work-12",
    title: "BLACK FIELD",
  },
];

const manyItems: WorkNavigationItem[] = Array.from(
  {
    length: 20,
  },
  (_, index) => ({
    id: `work-${index + 1}`,
    title: `WORK ${String(index + 1).padStart(2, "0")}`,
  }),
);

const meta = {
  title: "Features/Work Navigation/Work Orbit",
  component: WorkOrbit,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <main className="min-h-[3000vh] bg-black">
        <Story />
      </main>
    ),
  ],
} satisfies Meta<typeof WorkOrbit>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: defaultItems,
  },
};

export const FewItems: Story = {
  args: {
    items: defaultItems.slice(0, 6),
  },
};

export const ManyItems: Story = {
  args: {
    items: manyItems,
  },
};
