import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { WorkNavigationControls } from "./work-navigation-controls";

const meta = {
  title: "Features/Work Viewer/Work Navigation Controls",
  component: WorkNavigationControls,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="relative h-24 w-[360px] bg-black">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkNavigationControls>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onPrevious: () => undefined,
    onNext: () => undefined,
  },
};
