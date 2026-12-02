import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  stories: ["./**/*.stories.@(ts|tsx)", "../src/**/*.stories.@(ts|tsx)"],
  staticDirs: ["../public"],
  framework: "@storybook/nextjs-vite",
  core: { disableTelemetry: true },
  // TypeScript 7.0 does not expose the compiler API used by server-side docgen.
  features: { docgenServer: false },
  typescript: { reactDocgen: "react-docgen" },
  previewHead: (head) => `${head}<link rel="icon" href="data:,">`,
};

export default config;
