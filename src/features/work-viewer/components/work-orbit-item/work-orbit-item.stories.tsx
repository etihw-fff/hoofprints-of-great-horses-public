import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CSSProperties } from "react";

import { WorkOrbitItem } from "./work-orbit-item";

const responsiveOrbitItemStyle = {
  "--work-orbit-font-size": "clamp(26px, 6.8vw, 42px)",
} as CSSProperties;

const meta = {
  title: "Features/Work Viewer/Work Orbit Item",
  component: WorkOrbitItem,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <main className="min-h-svh w-full overflow-hidden bg-black p-4">
        <div className="h-20 w-full max-w-[800px]" style={responsiveOrbitItemStyle}>
          <Story />
        </div>
      </main>
    ),
  ],
} satisfies Meta<typeof WorkOrbitItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "SILENT BLOOM",
    isCurrent: false,
    isEntryReady: true,
    isInteractive: true,
  },
};

export const Current: Story = {
  args: {
    ...Default.args,
    isCurrent: true,
  },
};

export const LongTitle: Story = {
  args: {
    ...Default.args,
    title: "A VERY LONG WORK TITLE",
  },
};

export const NonInteractive: Story = {
  args: {
    ...Default.args,
    isInteractive: false,
  },
};
