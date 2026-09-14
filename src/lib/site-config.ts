const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

export const siteConfig = {
  name: "Hoofprints of Great Horses",
  shortName: "Hoofprints",
  description:
    "偉大な競走馬たちが残した軌跡を、映像とインタラクティブな表現で辿るビジュアルアーカイブ。",
  url: siteUrl,
  lang: "ja",
  locale: "ja_JP",
  themeColor: "#000000",
} as const;
