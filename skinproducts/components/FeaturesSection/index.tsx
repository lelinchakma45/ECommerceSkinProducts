'use client';

import { Icon } from '@iconify/react';

const FeaturesSection = () => {
  const features = [
    {
      icon: 'mdi:truck-outline',
      title: 'Free Shipping',
      description: 'You get your items delivered without any extra cost',
    },
    {
      icon: 'mdi:microphone',
      title: 'Great Support 24/7',
      description: 'Our customer support team is available around the clock',
    },
    {
      icon: 'mdi:shield-check-outline',
      title: 'Secure Payment',
      description: 'Buy confidently, as our payment is securely',
    },
    {
      icon: 'mdi:keyboard-return',
      title: 'Return Available',
      description: 'Making it easy to return any items if you\'re not satisfied.',
    },
  ];

  return (
    <section className="py-6">
      <div className="max-w-7xl mx-auto px-3 py-12 bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="relative">
              {/* Card */}
              <div className="flex items-center gap-4 p-6 bg-white transition-shadow">
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 bg-gray-100 rounded-full w-14 h-14 -z-10"></div>
                  <div className="w-14 h-14 rounded-full border border-gray-900 flex items-center justify-center">
                    <Icon icon={feature.icon} className="w-6 h-6 text-gray-900" />
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-base font-semibold text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
              {index < features.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 flex-col justify-center items-center z-10">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <div className="w-px h-10 bg-gray-500"></div>
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
