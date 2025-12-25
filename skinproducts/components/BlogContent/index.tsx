import Image from 'next/image';
import RecentArticles from '@/components/RecentArticles';

const BlogContent = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2">
            {/* Featured Image */}
            <div className="relative h-[400px] bg-gray-50 rounded-lg overflow-hidden mb-8">
              <Image
                src="/blogs/33ec12af640dfbc2151669778ee42055c1ce947d.png"
                alt="Hydrate for Glowing Skin"
                fill
                className="object-cover"
              />
            </div>

            {/* Date Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              3 January 2024
            </div>

            {/* Article Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Hydrate for Glowing Skin
            </h1>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none space-y-6">
              {/* Introduction */}
              <p className="text-gray-700 leading-relaxed">
                Glowing skin isn't just a matter of good genes, it's also about taking care of the
                powerhouse of achieving it. When your body is well-hydrated, your skin reaps the benefits.
                From plumping up fine lines to giving you a dewy, radiant look, hydration is key.
                In this article, we'll dive into why hydration is so important for your skin and how you can
                achieve that much-desired glow.
              </p>

              {/* Section 1 */}
              <div className="mt-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Why Hydration is Essential for Skin
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our skin is made up of cells, and like all cells in the body, they're made up of water.
                  Without adequate hydration, your skin becomes dry, tight, and more prone to wrinkles.
                  Proper hydration helps maintain skin's elasticity and appearance, warding off signs of
                  aging like fine lines and wrinkles.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Prevents Premature Aging: Proper hydration lessens the appearance of fine lines and
                    wrinkles.</li>
                  <li>Flushes Out Toxins: Water helps cleanse your body from the inside, reflecting in
                    clearer skin.</li>
                  <li>Enhances Cell Turnover: When hydrated properly, skin's healing ability increases,
                    leading to a healthier complexion.</li>
                </ul>
              </div>

              {/* Section 2 */}
              <div className="mt-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Top Tips to Stay Hydrated for Glowing Skin
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Aim for at least 8 glasses (2 liters) of water daily, adjust based on activity level
                  and climate. Include hydration-rich foods such as watermelon, oranges, and cucumbers
                  that can supplement your daily water intake.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
                  Moisturize from the Outside Too
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Use a hydrating moisturizer that's suitable for your skin type. Look for ingredients
                  like hyaluronic acid and glycerin that help lock in moisture. Invest in a humidifier
                  if you live in a dry climate or use heating/cooling systems frequently. This adds
                  moisture back into the air and your skin.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
                  Limit Dehydrating Habits
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Both alcohol and caffeine can act as diuretics, so if you drink coffee or alcohol,
                  up your water intake to compensate. If you smoke, consider quitting or cutting back
                  because smoking dehydrates your skin, among other health issues.
                </p>
              </div>

              {/* Read More Link */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <a href="#" className="text-orange-500 font-medium inline-flex items-center gap-2 hover:gap-3 transition-all">
                  Read more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Sidebar - 1 column */}
          <div className="lg:col-span-1">
            <RecentArticles />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogContent;
