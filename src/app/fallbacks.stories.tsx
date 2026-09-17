import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import RootError from "./error";
import { GlobalErrorContent } from "./global-error";
import LoadingScreen from "./loading";
import NotFoundScreen from "./not-found";

const meta = {
  title: "App/Fallbacks",
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const routeError = Object.assign(new Error("Preview route error"), {
  digest: "preview-route-error",
});

const criticalError = Object.assign(new Error("Preview critical error"), {
  digest: "preview-global-error",
});

export const RouteError: Story = {
  render: () => <RootError error={routeError} reset={() => undefined} />,
};

export const CriticalError: Story = {
  render: () => <GlobalErrorContent error={criticalError} reset={() => undefined} />,
};

export const Loading: Story = {
  render: () => <LoadingScreen />,
};

export const NotFound: Story = {
  render: () => <NotFoundScreen />,
};
