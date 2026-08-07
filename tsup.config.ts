import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/server.ts"],
  format: ["esm"],
  target: "node20",
  platform: "node",
  outDir: "dist",
  clean: true,
  bundle: true,
  splitting: false,
  sourcemap: true,
  dts: false,
  banner: {
    js: `
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
`,
  },
  // Keep Prisma client and runtime external to avoid dynamic-require bundling issues
  external: [
    "src/generated/prisma/**",
    "@prisma/client-runtime-utils",
    "@prisma/client",
    "@prisma/adapter-pg"
  ]
});