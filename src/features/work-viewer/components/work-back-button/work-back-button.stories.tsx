import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { WorkBackButton } from "./work-back-button";

const meta = {
  title: "Features/Work Viewer/Work Back Button",
  component: WorkBackButton,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div className="min-h-svh bg-black">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkBackButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isEntryReady: true,
  },
};
