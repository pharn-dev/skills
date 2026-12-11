import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/.cache/**",
      "**/dist/**",
      "**/evals/results/**",
      // src/phargus has its own package.json, ESLint config and CI job, and generates plugins/phargus.
      "src/phargus/**",
      "plugins/phargus/**",
      ".claude/**",
      // Codex's import of the Claude Code setup (gitignored); never this repo's code.
      ".agents/**",
      ".codex/**",
    ],
  },
  js.configs.recommended,
  { files: ["**/*.{js,mjs}"], languageOptions: { globals: globals.node } },
  { files: ["**/*.cjs"], languageOptions: { sourceType: "commonjs", globals: globals.node } },
  prettier,
];
