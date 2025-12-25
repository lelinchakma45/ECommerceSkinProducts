import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { blogPosts } from '@/lib/data';

const OurBlog = () => {

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-3">
            Our blog
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Explore tips, trends, and insights for glowing skin and healthy hair on our blog. Your go-to guide for natural beauty and self-care
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-10 gap-6">
          {blogPosts.map((post, index) => (
            <Link
              key={post.id}
              href={`/blogs/${post.id}`}
              className={`rounded-xl overflow-hidden transition-all duration-300 cursor-pointer group block ${
                index === 0 ? 'md:col-span-6 lg:col-span-3' : ''
              } ${
                index === 1 ? 'md:col-span-6 lg:col-span-4' : ''
              } ${
                index === 2 ? 'md:col-span-6 lg:col-span-3' : ''
              }`}
            >
              {/* Blog Image */}
              <div className={`relative w-full ${index === 1 ? 'h-80' : 'h-56'}`}>
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>

              {/* Blog Content */}
              <div className="py-6">
                {index === 1 && (
                  <p className="text-yellow-500 text-sm font-medium mb-3">{post.date}</p>
                )}
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-2">
                  {post.excerpt}
                </p>
                <div className="text-gray-900 hover:text-orange-500 transition-colors">
                  <Icon icon="hugeicons:arrow-right-02" className="w-6 h-6" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurBlog;
