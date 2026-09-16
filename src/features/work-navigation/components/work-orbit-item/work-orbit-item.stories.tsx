import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { WorkOrbitItem } from "./work-orbit-item";

const meta = {
  title: "Features/Work Navigation/Work Orbit Item",
  component: WorkOrbitItem,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-[800px] bg-black p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkOrbitItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "SILENT BLOOM",
    isCurrent: false,
  },
};

export const Current: Story = {
  args: {
    title: "SILENT BLOOM",
    isCurrent: true,
  },
};

export const LongTitle: Story = {
  args: {
    title: "A VERY LONG WORK TITLE",
    isCurrent: false,
  },
};
