import { Config } from "@ladle/react";
import path from "path";
import type { UserConfig } from "vite";

export default {
  theme: {
    colors: {
      accent: "#8b5cf6",
      background: "#ffffff",
      backgroundSecondary: "#f4f4f5",
      text: "#18181b",
      textSecondary: "#71717a",
    },
  },
  defaultTheme: "light",
  vite: {
    config: (viteConfig: UserConfig) => ({
      ...viteConfig,
      resolve: {
        alias: {
          "@": path.resolve(__dirname, "../src"),
          "@modules": path.resolve(__dirname, "../src/modules"),
          "@shared": path.resolve(__dirname, "../src/shared"),
          "@config": path.resolve(__dirname, "../src/config"),
          "@mocks": path.resolve(__dirname, "../src/mocks"),
          "@tests": path.resolve(__dirname, "../tests"),
        },
      },
    }),
  },
} as Config;
