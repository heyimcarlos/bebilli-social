import { defineConfig } from "eslint/config";

import { baseConfig, restrictEnvAccess } from "@bebilli-social/eslint-config/base";
import { reactConfig } from "@bebilli-social/eslint-config/react";

export default defineConfig(
  {
    ignores: [".nitro/**", ".output/**", ".tanstack/**"],
  },
  baseConfig,
  reactConfig,
  restrictEnvAccess,
);
