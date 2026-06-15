// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Allow switching the deploy target via env. Lovable sandbox always builds with
// the cloudflare-module preset (sandbox-managed); on Netlify we set
// DEPLOY_TARGET=netlify so Nitro produces a Netlify-compatible output and the
// static assets land in dist/public.
const deployTarget = process.env.DEPLOY_TARGET;

export default defineConfig({
  tanstackStart: {
    // Explicit entry paths so resolution works on all build hosts (Netlify, Cloudflare, sandbox).
    // The default src/ baseNames are "router", "server", "client", "start".
    router: { entry: "router" },
    server: { entry: "server" },
  },
  ...(deployTarget === "netlify"
    ? {
        nitro: {
          preset: "netlify",
          output: {
            dir: "dist",
            publicDir: "dist/public",
          },
        },
      }
    : {}),
});
