export type LocalArticleCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const LOCAL_ARTICLE_COVERS: Record<string, LocalArticleCover> = {
  'eatropolis-brings-the-best-of-aucklands-food-scene-under-one-roof': {
    src: '/brand/eatropolis-article-cover.jpg',
    alt: 'Eatropolis culinary lineup',
    width: 1920,
    height: 1368,
  },
};

export const getLocalArticleCover = (slug?: string | null) =>
  slug ? LOCAL_ARTICLE_COVERS[slug] : undefined;
