'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  readTime: string;
}

const BlogsGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Posts' },
    { id: 'skincare', label: 'Skincare' },
    { id: 'haircare', label: 'Hair Care' },
    { id: 'tips', label: 'Tips & Tricks' },
    { id: 'reviews', label: 'Reviews' },
  ];

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'Tips for Hair Growth',
      excerpt: 'Discover the best tips and techniques for promoting healthy hair growth naturally. Learn about essential nutrients and care routines.',
      image: '/blogs/e58cd266fbccbe65c0981a64f98faa75f7284be3.png',
      date: '12 Dec 2024',
      category: 'haircare',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Hacks for Glowing Skin',
      excerpt: 'Unlock the secrets to radiant, glowing skin with these simple yet effective skincare hacks that really work.',
      image: '/blogs/33ec12af640dfbc2151669778ee42055c1ce947d.png',
      date: '15 Dec 2024',
      category: 'skincare',
      readTime: '4 min read',
    },
    {
      id: 3,
      title: 'Avoid These Hair Care Mistakes',
      excerpt: 'Common hair care mistakes that could be damaging your hair. Learn what to avoid for healthier, stronger locks.',
      image: '/blogs/b08ee4c5168669ce5ade6ca5cbcfc883448afc88.png',
      date: '18 Dec 2024',
      category: 'haircare',
      readTime: '6 min read',
    },
    {
      id: 4,
      title: 'Morning Skincare Routine',
      excerpt: 'Start your day right with the perfect morning skincare routine. Essential steps for fresh, healthy-looking skin.',
      image: '/blogs/e58cd266fbccbe65c0981a64f98faa75f7284be3.png',
      date: '20 Dec 2024',
      category: 'skincare',
      readTime: '5 min read',
    },
    {
      id: 5,
      title: 'Best Products for Dry Skin',
      excerpt: 'Our top picks for combating dry skin. Reviews of the most effective moisturizers and treatments.',
      image: '/blogs/33ec12af640dfbc2151669778ee42055c1ce947d.png',
      date: '22 Dec 2024',
      category: 'reviews',
      readTime: '7 min read',
    },
    {
      id: 6,
      title: 'Natural Hair Masks',
      excerpt: 'DIY hair masks using natural ingredients from your kitchen. Affordable solutions for beautiful hair.',
      image: '/blogs/b08ee4c5168669ce5ade6ca5cbcfc883448afc88.png',
      date: '23 Dec 2024',
      category: 'tips',
      readTime: '4 min read',
    },
    {
      id: 7,
      title: 'Anti-Aging Skincare Tips',
      excerpt: 'Combat signs of aging with these proven skincare tips and product recommendations for mature skin.',
      image: '/blogs/e58cd266fbccbe65c0981a64f98faa75f7284be3.png',
      date: '24 Dec 2024',
      category: 'skincare',
      readTime: '6 min read',
    },
    {
      id: 8,
      title: 'Understanding Your Skin Type',
      excerpt: 'Learn how to identify your skin type and choose the right products for your unique needs.',
      image: '/blogs/33ec12af640dfbc2151669778ee42055c1ce947d.png',
      date: '25 Dec 2024',
      category: 'tips',
      readTime: '5 min read',
    },
    {
      id: 9,
      title: 'Best Hair Oils Reviewed',
      excerpt: 'Comprehensive review of the best hair oils on the market. Find the perfect oil for your hair type.',
      image: '/blogs/b08ee4c5168669ce5ade6ca5cbcfc883448afc88.png',
      date: '26 Dec 2024',
      category: 'reviews',
      readTime: '8 min read',
    },
  ];

  const filteredPosts =
    selectedCategory === 'all'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-2 mb-12" data-aos="fade-up">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPosts.map((post, index) => (
            <div key={post.id} data-aos="fade-up" data-aos-delay={index * 50}>
              <Link href={`/blogs/${post.id}`}>
                <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100">
                  <div className="relative h-56 bg-gray-50 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                      <span>•</span>
                      <span className="capitalize text-orange-500">{post.category}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-1">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="pt-2">
                      <span className="text-orange-500 text-sm font-medium inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                        Read more
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        {filteredPosts.length === 0 && (
          <div className="text-center py-12" data-aos="fade-up">
            <p className="text-gray-500 text-lg">No blog posts found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogsGrid;
