import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { WorkNavigationControls } from "./work-navigation-controls";

const meta = {
  title: "Features/Work Viewer/Work Navigation Controls",
  component: WorkNavigationControls,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <main className="min-h-svh w-full overflow-hidden bg-black p-4">
        <div className="relative h-24 w-full">
          <Story />
        </div>
      </main>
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
