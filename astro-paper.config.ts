import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://nithissh7.github.io/",
    title: "realnits",
    description:
      "Security research, written down. Vulnerability research, CVE write-ups and CTF challenges by Nithissh.",
    author: "Nithissh",
    profile: "https://nithissh7.github.io/about/",
    ogImage: "og.png",
    lang: "en",
    timezone: "Asia/Kolkata",
    dir: "ltr",
  },
  posts: {
    perPage: 8,
    perIndex: 8,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/nithissh7" },
    { name: "linkedin", url: "https://linkedin.com/in/nithisshs" },
    { name: "mail", url: "mailto:realnits@gmail.com" },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/sharing/share-offsite/?url=",
    },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
