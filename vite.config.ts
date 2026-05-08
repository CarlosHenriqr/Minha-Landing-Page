import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // plugin para adicionar o tailwindcss ao vite

export default defineConfig({
  plugins: [react(), tailwindcss()],
});