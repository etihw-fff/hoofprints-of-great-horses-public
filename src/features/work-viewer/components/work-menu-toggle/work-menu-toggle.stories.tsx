import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { WorkMenuToggle } from "./work-menu-toggle";

const meta = {
  title: "Features/Work Viewer/Work Menu Toggle",
  component: WorkMenuToggle,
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
} satisfies Meta<typeof WorkMenuToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  args: {
    isOpen: false,
    isEntryReady: true,
    onClick: () => undefined,
  },
};

export const Open: Story = {
  args: {
    isOpen: true,
    isEntryReady: true,
    onClick: () => undefined,
  },
};
