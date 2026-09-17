export const siteConfig = {
  name: "Hoofprints of Great Horses",
  shortName: "Hoofprints",
  description:
    "偉大な競走馬たちが残した軌跡を、映像とインタラクティブな表現で辿るビジュアルアーカイブ。",
  url: "https://kudomashiro.me/hoofprints-of-great-horses",
  basePath: "/hoofprints-of-great-horses",
  lang: "ja",
  locale: "ja_JP",
  themeColor: "#000000",
} as const;

export function withBasePath(path: string) {
  return `${siteConfig.basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
