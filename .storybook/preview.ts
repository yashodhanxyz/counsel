import type { Preview } from "@storybook/react-vite";
import "../src/styles/global.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "error",
    },
    backgrounds: {
      default: "sand",
      values: [
        { name: "sand", value: "#F6F4F3" },
        { name: "white", value: "#FFFFFF" },
        { name: "kilimanjaro", value: "#200C05" },
      ],
    },
  },
};

export default preview;
