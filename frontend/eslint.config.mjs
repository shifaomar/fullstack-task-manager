// import globals from "globals";
// import pluginJs from "@eslint/js";
// import tseslint from "typescript-eslint";
// import pluginReact from "eslint-plugin-react";


// /** @type {import('eslint').Linter.Config[]} */
// export default [
//   {files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"]},
//   {files: ["**/*.js"], languageOptions: {sourceType: "commonjs"}},
//   {languageOptions: { globals: globals.browser }},
//   pluginJs.configs.recommended,
//   ...tseslint.configs.recommended,
//   pluginReact.configs.flat.recommended,
// ];
import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import eslintPluginPrettier from "eslint-plugin-prettier";

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"], // Target all JS/TS files
    languageOptions: {
      globals: globals.browser, // Use browser globals
    },
    rules: {
      "quotes": ["error", "single"], // Enforce single quotes for strings
      "semi": ["error", "always"], // Enforce semicolons at the end of statements
      "indent": ["error", 2], // Enforce 2-space indentation
      "no-console": ["warn"], // Allow console logs with a warning
      "no-debugger": ["warn"], // Allow debugger with a warning
      "eqeqeq": ["error", "always"], // Enforce strict equality (===)
      "curly": ["error", "all"], // Enforce curly braces for all control structures
      "prefer-const": ["error"], // Prefer const over let when variables are never reassigned
      // Prettier rules as ESLint rules (these are the ones Prettier will check)
      "prettier/prettier": ["error", {
        "singleQuote": true, // Enforce single quotes (same as the "quotes" rule above)
        "semi": true, // Enforce semicolons (same as the "semi" rule above)
        "tabWidth": 2, // Set tab width to 2 spaces (same as the "indent" rule above)
      }]
    }
  },
  {
    files: ["**/*.js"],
    languageOptions: { sourceType: "commonjs" }, // For CommonJS files (like Node.js code)
    rules: {
      "no-var": ["error"], // Disallow the use of var
    }
  },
  {
    files: ["**/*.ts", "**/*.tsx"], // Target TypeScript files
    languageOptions: {
      parser: "@typescript-eslint/parser", // Use TypeScript parser for TypeScript files
      globals: globals.browser, // Use browser globals for TypeScript
    },
    rules: {
      "@typescript-eslint/no-explicit-any": ["error"], // Avoid the usage of 'any' in TypeScript
      "@typescript-eslint/explicit-module-boundary-types": ["warn"], // Encourage explicit return types for functions
    }
  },
  {
    languageOptions: { globals: globals.browser }, // Use browser globals
    plugins: [pluginReact],
    rules: {
      "react/prop-types": ["off"], // If using TypeScript, you might want to disable prop-types
      "react/jsx-uses-react": ["error"], // Ensure React is in scope for JSX
      "react/jsx-uses-vars": ["error"], // Ensure JSX variables are not unused
    },
  },
  pluginJs.configs.recommended, // Recommended JS rules
  ...tseslint.configs.recommended, // Recommended TypeScript rules
  pluginReact.configs.flat.recommended, // Recommended React rules
  "plugin:prettier/recommended", // Integrate Prettier plugin with recommended settings
  "prettier" // Disable conflicting ESLint rules
];

