import eslintJs from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier";
import importXPlugin from "eslint-plugin-import-x";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import pluginVue from "eslint-plugin-vue";

export default defineConfig(
  globalIgnores(["**/dist/**", "**/public/**", ".cache/**"]),

  ...importXPlugin.configs.recommended,
  {
    plugins: {
      "simple-import-sort": simpleImportSort
    },
    rules: {
      "import-x/first": "error",
      "import-x/newline-after-import": "error",
      "import-x/no-duplicates": "error",
      "import-x/no-unresolved": "off",

      "simple-import-sort/exports": "error",
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            ["^vue", "^@?\\w"],
            ["^(@|components)(/.*|$)"],
            ["^\\.\\.(?!/?$)", "^\\.\\./?$"],
            ["^\\./(?=.*/)(?!/?$)", "^\\.(?!/?$)", "^\\./?$"],
            ["^.+\\.?(css)$"],
            ["^\\u0000"]
          ]
        }
      ]
    }
  },

  eslintJs.configs.recommended,
  pluginVue.configs["flat/recommended"],
  {
    files: ["**/*.{js,jsx,mjs,vue}"],
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    rules: {
      "no-debugger": "off",

      "vue/multi-word-component-names": "off",
      "vue/no-reserved-component-names": "off",
      "vue/mustache-interpolation-spacing": ["error", "always"],
      "vue/prop-name-casing": "error",
      "vue/require-default-prop": "error",
      "vue/require-prop-types": "error",
      "vue/attributes-order": "error"
    }
  },

  {
    files: ["**/*.{test,spec}.js"],
    ...vitest.configs.recommended,
    languageOptions: {
      globals: vitest.configs.env.languageOptions.globals
    }
  },

  eslintConfigPrettier
);
