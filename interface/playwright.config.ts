import { execSync } from "node:child_process";
import { defineConfig, devices } from "@playwright/test";

const supabaseLocal = JSON.parse(
  execSync("npx supabase status -o json", {
    cwd: "../core",
    stdio: ["ignore", "pipe", "ignore"],
  }).toString(),
);
process.env.SUPABASE_LOCAL_URL = supabaseLocal.API_URL;
process.env.SUPABASE_LOCAL_CHAVE_SECRETA = supabaseLocal.SERVICE_ROLE_KEY;

const pastaDoAppDeTeste = "node_modules/.app-de-teste";

export default defineConfig({
  testDir: "testes",
  use: {
    ...devices["Pixel 7"],
    channel: "msedge",
    baseURL: "http://localhost:5199",
    locale: "pt-BR",
  },
  webServer: {
    command: `npx vite build --outDir ${pastaDoAppDeTeste} && npx vite preview --outDir ${pastaDoAppDeTeste} --port 5199 --strictPort`,
    url: "http://localhost:5199",
    env: {
      VITE_SUPABASE_URL: supabaseLocal.API_URL,
      VITE_SUPABASE_PUBLISHABLE_KEY: supabaseLocal.ANON_KEY,
    },
  },
});
