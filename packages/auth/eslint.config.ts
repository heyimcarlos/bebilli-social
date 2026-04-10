import { defineConfig } from "eslint/config";

import { baseConfig, restrictEnvAccess } from "@bebilli-social/eslint-config/base";

export default defineConfig(
  {
    ignores: ["script/**"],
  },
  baseConfig,
  restrictEnvAccess,
);
