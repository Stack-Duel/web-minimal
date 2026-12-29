import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import pluginQuery from "@tanstack/eslint-plugin-query";
import boundaries from "eslint-plugin-boundaries";

const effectMessage =
  "Effects are not allowed. Fetch with TanStack Query, handle interactions in event handlers, and attach to DOM nodes with a ref callback.";

const noEffects = [
  "ImportSpecifier[imported.name=/^use(Layout|Insertion)?Effect$/]",
  "MemberExpression[property.name=/^use(Layout|Insertion)?Effect$/]",
].map((selector) => ({ selector, message: effectMessage }));

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...pluginQuery.configs["flat/recommended"],
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      "boundaries/elements": [
        { type: "app", pattern: "app" },
        {
          type: "feature",
          pattern: "features/*",
          capture: ["feature"],
        },
        { type: "shared", pattern: "shared" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          message:
            "Imports go app -> features -> shared, and a feature cannot import another feature.",
          policies: [
            {
              from: { element: { type: "app" } },
              allow: {
                to: { element: { type: ["app", "feature", "shared"] } },
              },
            },
            {
              from: { element: { type: "feature" } },
              allow: { to: { element: { type: "shared" } } },
            },
            {
              from: { element: { type: "shared" } },
              allow: { to: { element: { type: "shared" } } },
            },
          ],
        },
      ],
      "react/no-danger": "error",
      "no-restricted-syntax": [
        "error",
        ...noEffects,
        {
          selector:
            "CallExpression[callee.name=/^use\\w*Store$/][arguments.length=0]",
          message:
            "Pass a selector. Without one the component rerenders on every store change.",
        },
        {
          selector:
            "CallExpression[callee.name=/^use\\w*Store$/] > ArrowFunctionExpression[body.type=/^(Identifier|ObjectExpression|ArrayExpression)$/]",
          message:
            "Select one value, or wrap a selector that builds an object in useShallow.",
        },
      ],
    },
  },
  {
    files: ["**/*-store.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...noEffects,
        {
          selector:
            ":matches(FunctionDeclaration, VariableDeclarator)[id.name=/^use[A-Z]/]:not([id.name=/Store$/])",
          message:
            "Export selectors instead of wrapping a store in a custom hook.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
    "shared/api/generated/**",
  ]),
]);

export default eslintConfig;
