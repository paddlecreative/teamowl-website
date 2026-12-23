// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(new URL(page).pathname),
    }),
  ],
  fonts: [
    {
      name: "Alan Sans",
      cssVariable: "--font-alan-sans",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 700,
            style: "normal",
            src: ["./src/assets/fonts/alan-sans-bold.woff2"],
          },
        ],
      },
    },
    {
      name: "Source Sans 3",
      cssVariable: "--font-source-sans",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: "200 900",
            style: "normal",
            src: ["./src/assets/fonts/source-sans-3-variable.woff2"],
          },
        ],
      },
    },
  ],
  vite: { build: { cssTarget: "safari15.4" } },
});
