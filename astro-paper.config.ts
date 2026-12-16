import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://astrowind-website.go.altare.global/",
    title: "邱初一的博客",
    description: "在路上，也在捣鼓 AI。记录旅行见闻、骑行日常、AI 工具实测和个人成长。",
    author: "邱初一",
    profile: "https://github.com/sakura8820536-lab",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
      url: "https://github.com/sakura8820536-lab/my-travel-blog/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/sakura8820536-lab" },
  ],
  shareLinks: [],
});
