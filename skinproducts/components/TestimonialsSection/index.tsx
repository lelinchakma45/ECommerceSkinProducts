'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  image: string;
}

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Stephen Smith',
      role: 'Team Leader',
      rating: 5,
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto sint eligendi possimus perspiciatis asperiores reiciendis hic amet alias aut quaerat maiores blanditiis.',
      image: '/testimonial/f7a3d33db4f923bbefb3ddbd13b7d2ef1ba16e0e.jpg',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Marketing Manager',
      rating: 5,
      text: 'Amazing products! My skin has never looked better. The quality is outstanding and delivery was super fast. Highly recommend to everyone!',
      image: '/testimonial/f7a3d33db4f923bbefb3ddbd13b7d2ef1ba16e0e.jpg',
    },
    {
      id: 3,
      name: 'Michael Brown',
      role: 'CEO',
      rating: 5,
      text: 'Great selection of products. Customer service was very helpful in choosing the right products for my skin type. Will definitely order again!',
      image: '/testimonial/f7a3d33db4f923bbefb3ddbd13b7d2ef1ba16e0e.jpg',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-3">Testimonials</h2>
            <p className="text-gray-600 text-sm">
              "See why our customers love our products! Real results, glowing reviews."
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-md border border-gray-300 hover:border-orange-500 hover:bg-orange-50 transition-colors flex items-center justify-center cursor-pointer"
            >
              <Icon icon="hugeicons:arrow-left-01" className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-md border border-gray-300 hover:border-orange-500 hover:bg-orange-50 transition-colors flex items-center justify-center cursor-pointer"
            >
              <Icon icon="hugeicons:arrow-right-01" className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Testimonial Card */}
        <div className="rounded-lg p-8">
          <div className="flex flex-col md:flex-row gap-8 items-end">
            {/* Customer Image */}
            <div className="flex-shrink-0">
              <div className="w-72 h-72 relative rounded-lg overflow-hidden">
                <Image
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="flex-1 space-y-6 flex flex-col items-start">
              <div className="w-full">
                <h3 className="text-2xl font-semibold text-gray-900 mb-1 text-left">
                  {currentTestimonial.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 text-left">({currentTestimonial.role})</p>

                {/* Star Rating */}
                <div className="flex gap-2 mb-6 justify-start">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded border border-orange-400 flex items-center justify-center bg-orange-50"
                    >
                      <Icon icon="solar:star-outline" className="w-5 h-5 text-orange-400" />
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed text-base text-left">
                "{currentTestimonial.text}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
