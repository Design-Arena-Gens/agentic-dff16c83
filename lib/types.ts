export type ResearchItem = {
  title: string;
  link: string;
  source: string;
  publishedAt?: string;
  excerpt?: string;
};

export type GeneratedPost = {
  headline: string;
  text: string;
  tags: string[];
};
