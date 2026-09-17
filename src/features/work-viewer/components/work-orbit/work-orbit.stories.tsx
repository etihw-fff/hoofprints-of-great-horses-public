import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import type { WorkViewerItem } from "../../types/work-viewer.types";

import { WorkOrbit } from "./work-orbit";

const defaultItems: WorkViewerItem[] = [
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

const manyItems: WorkViewerItem[] = Array.from(
  {
    length: 20,
  },
  (_, index) => ({
    id: `work-${index + 1}`,
    title: `WORK ${String(index + 1).padStart(2, "0")}`,
  }),
);

const meta = {
  title: "Features/Work Viewer/Work Orbit",
  component: WorkOrbit,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <main className="min-h-svh overflow-hidden bg-black md:min-h-[3000vh] md:overflow-visible">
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
    currentIndex: 0,
    isEntryReady: true,
    isInteractive: true,
    isMobileMenuOpen: false,
    isMobileViewport: false,
    onSelect: () => undefined,
  },
};

export const CurrentMiddle: Story = {
  args: {
    ...Default.args,
    currentIndex: 5,
  },
};

export const FewItems: Story = {
  args: {
    ...Default.args,
    items: defaultItems.slice(0, 6),
  },
};

export const ManyItems: Story = {
  args: {
    ...Default.args,
    items: manyItems,
  },
};

export const MobileInteraction: Story = {
  globals: {
    viewport: {
      value: "iphone13",
      isRotated: false,
    },
  },
  args: {
    ...Default.args,
    isMobileMenuOpen: true,
    isMobileViewport: true,
  },
};
