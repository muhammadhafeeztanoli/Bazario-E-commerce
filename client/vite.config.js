import { defineConfig, transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    {
      name: "jsx-in-js",
      async transform(code, id) {
        if (!/src\/.*\.js$/.test(id)) return null;
        return transformWithEsbuild(code, id, { loader: "jsx", jsx: "automatic" });
      },
    },
    react(),
  ],
  server: { port: 5173 },
  preview: { port: 4173 },
  optimizeDeps: { esbuildOptions: { loader: { ".js": "jsx" } } },
});
