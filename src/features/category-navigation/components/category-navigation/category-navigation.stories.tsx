import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CategoryNavigation } from "./category-navigation";

const meta = {
  title: "Features/Category Navigation",
  component: CategoryNavigation,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <main className="h-svh overflow-hidden bg-[#eaeaea]">
        <Story />
      </main>
    ),
  ],
} satisfies Meta<typeof CategoryNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
