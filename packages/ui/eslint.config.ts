import { defineConfig } from "eslint/config";

import { baseConfig } from "@bebilli-social/eslint-config/base";
import { reactConfig } from "@bebilli-social/eslint-config/react";

export default defineConfig(
  {
    ignores: ["dist/**"],
  },
  baseConfig,
  reactConfig,
);
