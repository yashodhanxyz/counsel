import StyleDictionary from "style-dictionary";
import { promises as fs } from "fs";
import path from "path";

// ─── Custom transforms ─────────────────────────────────────────────────────

// Turns { color.toast.500 } references into CSS variable calls
StyleDictionary.registerTransform({
  name: "value/css-var-reference",
  type: "value",
  filter: (token) => typeof token.$value === "string" && token.$value.startsWith("{"),
  transform: (token) => {
    return token.$value
      .replace(/\{([^}]+)\}/g, (_, ref) => {
        const varName = ref.replace(/\./g, "-");
        return `var(--${varName})`;
      });
  },
});

// ─── Config ────────────────────────────────────────────────────────────────

const sd = new StyleDictionary({
  source: [
    "src/tokens/src/primitive/**/*.json",
    "src/tokens/src/semantic/**/*.json",
    "src/tokens/src/component/**/*.json",
  ],
  platforms: {
    css: {
      transformGroup: "css",
      prefix: "",
      buildPath: "src/tokens/build/",
      files: [
        {
          destination: "tokens.css",
          format: "css/variables",
          options: {
            selector: ":root",
            outputReferences: true,
          },
        },
      ],
    },
    js: {
      transformGroup: "js",
      buildPath: "src/tokens/build/",
      files: [
        {
          destination: "tokens.js",
          format: "javascript/es6",
        },
        {
          destination: "tokens.d.ts",
          format: "typescript/es6-declarations",
        },
      ],
    },
  },
});

await sd.buildAllPlatforms();
console.log("\n✅  Tokens built successfully");
