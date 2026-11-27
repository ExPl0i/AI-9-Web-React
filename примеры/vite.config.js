import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Примеры открываются на порту 5174, чтобы не мешать практической работе на 5173.
export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5174 },
});
