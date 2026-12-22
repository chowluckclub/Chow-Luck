export type LocalArticleCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const LOCAL_ARTICLE_COVERS: Record<string, LocalArticleCover> = {
  'eatropolis-brings-the-best-of-aucklands-food-scene-under-one-roof': {
    src: '/brand/eatropolis-cover.jpg',
    alt: 'Crowd outside the red Eatropolis arch',
    width: 1024,
    height: 682,
  },
};

export const getLocalArticleCover = (slug?: string | null) =>
  slug ? LOCAL_ARTICLE_COVERS[slug] : undefined;
