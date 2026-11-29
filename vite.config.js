import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site under its repository name.
  base: process.env.GITHUB_ACTIONS === "true" ? "/fexa_f/" : "/",
});
