import { defineConfig } from "eslint/config";

import { baseConfig, restrictEnvAccess } from "@bebilli-social/eslint-config/base";
import { nextjsConfig } from "@bebilli-social/eslint-config/nextjs";
import { reactConfig } from "@bebilli-social/eslint-config/react";

export default defineConfig(
  {
    ignores: [".next/**"],
  },
  baseConfig,
  reactConfig,
  nextjsConfig,
  restrictEnvAccess,
);
