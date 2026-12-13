import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import * as pluginImportX from "eslint-plugin-import-x";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["src/template/", "lib/", "bin/", ".cache/"]),

  {
    files: ["**/*.{js,ts,mjs,mts}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      pluginImportX.flatConfigs.recommended,
      pluginImportX.flatConfigs.typescript
    ],
    plugins: {
      "simple-import-sort": simpleImportSort
    },
    rules: {
      "simple-import-sort/exports": "error",
      "simple-import-sort/imports": "error",

      "import-x/newline-after-import": "error",
      "import-x/no-duplicates": "error",
      "import-x/named": "off",
      "import-x/namespace": "off",
      "import-x/default": "off",
      "import-x/no-named-as-default-member": "off",
      "import-x/no-unresolved": "off"
    },
    settings: {
      "import-x/resolver-next": [pluginImportX.createNodeResolver()]
    }
  }
);
