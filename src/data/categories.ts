import frame001 from "@/assets/images/horse/frame_001.webp";
import frame002 from "@/assets/images/horse/frame_002.webp";
import frame003 from "@/assets/images/horse/frame_003.webp";
import frame004 from "@/assets/images/horse/frame_004.webp";
import frame005 from "@/assets/images/horse/frame_005.webp";
import frame006 from "@/assets/images/horse/frame_006.webp";
import frame007 from "@/assets/images/horse/frame_007.webp";
import frame008 from "@/assets/images/horse/frame_008.webp";
import frame009 from "@/assets/images/horse/frame_009.webp";
import frame010 from "@/assets/images/horse/frame_010.webp";
import frame011 from "@/assets/images/horse/frame_011.webp";
import frame012 from "@/assets/images/horse/frame_012.webp";
import frame013 from "@/assets/images/horse/frame_013.webp";
import frame014 from "@/assets/images/horse/frame_014.webp";
import frame015 from "@/assets/images/horse/frame_015.webp";
import frame016 from "@/assets/images/horse/frame_016.webp";
import frame017 from "@/assets/images/horse/frame_017.webp";

import type { CategoryInfo } from "@/types/playlist-types";

export const categories = {
  sundaySilence: {
    id: "sunday-silence",
    title: "SUNDAY SILENCE",
    image: frame001,
  },
  deepImpact: {
    id: "deep-impact",
    title: "DEEP IMPACT",
    image: frame002,
  },
  stayGold: {
    id: "stay-gold",
    title: "STAY GOLD",
    image: frame003,
  },
  kingKamehameha: {
    id: "king-kamehameha",
    title: "KING KAMEHAMEHA",
    image: frame004,
  },
  briansTime: {
    id: "brians-time",
    title: "BRIAN'S TIME",
    image: frame005,
  },
  lordKanaloa: {
    id: "lord-kanaloa",
    title: "LORD KANALOA",
    image: frame006,
  },
  heartsCry: {
    id: "hearts-cry",
    title: "HEART'S CRY",
    image: frame007,
  },
  satsukiSho: {
    id: "satsuki-sho",
    title: "SATSUKI SHO",
    image: frame008,
  },
  japaneseDerby: {
    id: "japanese-derby",
    title: "JAPANESE DERBY",
    image: frame009,
  },
  japaneseStLeger: {
    id: "japanese-st-leger",
    title: "JAPANESE ST LEGER",
    image: frame010,
  },
  tripleCrown: {
    id: "triple-crown",
    title: "TRIPLE CROWN",
    image: frame011,
  },
  tripleTiara: {
    id: "triple-tiara",
    title: "TRIPLE TIARA",
    image: frame012,
  },
  horseOfTheYear: {
    id: "horse-of-the-year",
    title: "HORSE OF THE YEAR",
    image: frame013,
  },
  tennoShoSpring: {
    id: "tenno-sho-spring",
    title: "TENNO SHO SPRING",
    image: frame014,
  },
  tennoShoAutumn: {
    id: "tenno-sho-autumn",
    title: "TENNO SHO AUTUMN",
    image: frame015,
  },
  takarazukaKinen: {
    id: "takarazuka-kinen",
    title: "TAKARAZUKA KINEN",
    image: frame016,
  },
  arimaKinen: {
    id: "arima-kinen",
    title: "ARIMA KINEN",
    image: frame017,
  },
} satisfies Record<string, CategoryInfo>;
