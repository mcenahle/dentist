// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import md3Theme from "starlight-theme-md3";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "dentist.dpdns.org",
      favicon: "/favicon.ico",
      defaultLocale: "zh-CN",
      locales: {
        root: {
          label: "简体中文",
          lang: "zh-CN",
        },
      },
      customCss: ["./src/styles/custom.css"],
      plugins: [md3Theme()],
      editLink: {
        baseUrl: "https://github.com/mcenahle/dentist/edit/main/",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/mcenahle/dentist",
        },
      ],
      sidebar: [
        {
          label: "关于我",
          items: [
            // Each item here is one entry in the navigation menu.
            {
              label: "我去过的牙科医疗机构",
              slug: "dental-clinics-i-have-visited",
            },
          ],
        },
        {
          label: "牙位表示法",
          items: [{ autogenerate: { directory: "tooth-numbering-system" } }],
        },
      ],
    }),
  ],
});
