export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Top oils for hair growth',
    excerpt: 'Boost your hair growth with oils like argan and rosemary. Learn how these natural remedies can transform your hair care routine.',
    image: '/blogs/33ec12af640dfbc2151669778ee42055c1ce947d.png',
    date: '12 Dec 2024',
  },
  {
    id: 2,
    title: 'Hydrate for Glowing Skin',
    excerpt: 'Keep your skin radiant and youthful with proper hydration. Discover the best lotions for your skin type',
    image: '/blogs/e58cd266fbccbe65c0981a64f98faa75f7284be3.png',
    date: '2 nd January 2025',
  },
  {
    id: 3,
    title: 'Avoid These Hair Care Mistakes',
    excerpt: 'Overwashing and wrong products can harm your hair. Find out how to care for your locks the right way!',
    image: '/blogs/b08ee4c5168669ce5ade6ca5cbcfc883448afc88.png',
    date: '18 Dec 2024',
  },
];
