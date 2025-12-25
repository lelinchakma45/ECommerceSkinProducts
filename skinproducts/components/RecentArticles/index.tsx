import Link from 'next/link';
import Image from 'next/image';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

const RecentArticles = () => {
  const articles: Article[] = [
    {
      id: 1,
      title: 'Hydrate for Glowing Skin',
      excerpt: 'Et habiisse hea aperiat iusto volumus diceret dico ulla loboris magna exercoss',
      date: '3 January 2024',
      image: '/blogs/e58cd266fbccbe65c0981a64f98faa75f7284be3.png',
    },
    {
      id: 2,
      title: 'Hydrate for Glowing Skin',
      excerpt: 'Et habiisse hea aperiat iusto volumus diceret dico ulla loboris magna exercoss',
      date: '3 January 2024',
      image: '/blogs/33ec12af640dfbc2151669778ee42055c1ce947d.png',
    },
    {
      id: 3,
      title: 'Hydrate for Glowing Skin',
      excerpt: 'Et habiisse hea aperiat iusto volumus diceret dico ulla loboris magna exercoss',
      date: '3 January 2024',
      image: '/blogs/b08ee4c5168669ce5ade6ca5cbcfc883448afc88.png',
    },
    {
      id: 4,
      title: 'Hydrate for Glowing Skin',
      excerpt: 'Et habiisse hea aperiat iusto volumus diceret dico ulla loboris magna exercoss',
      date: '3 January 2024',
      image: '/blogs/e58cd266fbccbe65c0981a64f98faa75f7284be3.png',
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Article</h3>
      <div className="space-y-6">
        {articles.map((article) => (
          <Link
            key={article.id}
            href={`/blogs/${article.id}`}
            className="flex gap-4 group cursor-pointer"
          >
            {/* Article Thumbnail */}
            <div className="relative flex-shrink-0 w-20 h-20 bg-gray-50 rounded-lg overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Article Info */}
            <div className="flex-1 space-y-1">
              <h4 className="text-sm font-semibold text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2">
                {article.title}
              </h4>
              <p className="text-xs text-gray-600 line-clamp-2">{article.excerpt}</p>
              <p className="text-xs text-gray-400">{article.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentArticles;
