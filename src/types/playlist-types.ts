import type { StaticImageData } from "next/image";

export type CategoryInfo = {
  id: string;
  title: string;
  image: StaticImageData;
};

export type Work = {
  id: string;
  title: string;

  media: {
    main: string;
    loop: string;
    end: string;
  };
};

export type Category = CategoryInfo & {
  works: Work[];
};
