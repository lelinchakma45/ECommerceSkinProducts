import Image from 'next/image';

const AboutHero = () => {
  return (
    <section className="bg-gradient-to-b from-[#f9f8f5] to-transparent py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            About us
          </h1>
          <p className="text-gray-600 mx-auto" >
            Try our must-haves: moisturizing oils, refreshing shampoos, and relaxing lotions for bright skin and resilient, healthy hair.
          </p>
        </div>
        <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg" data-aos="fade-up" data-aos-delay="200">
          <Image
            src="/abouts/c0f3e96918733b1a7ec6be4f58a00aba6914a7c8.png"
            alt="About us - Team"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
