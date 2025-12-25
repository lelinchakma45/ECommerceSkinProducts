import Image from 'next/image';

const WhoAreWe = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
              Who are we
            </h2>
            <p className="text-gray-600 leading-relaxed">
              With a dedicated team of professionals, cutting-edge technology, and a forward-thinking mindset, we strive to go beyond expectations. Whether it's transforming ideas into reality, driving growth, or embracing sustainability, we are here to lead the way.
            </p>

            <p className="text-gray-700">
              <span className="font-semibold">Our Mission:</span> To inspire progress and create value through innovative solutions.
            </p>

            <p className="text-gray-700">
              <span className="font-semibold">Our Vision:</span> To be a global leader recognized for excellence, trust, and impact.
            </p>
          </div>

          {/* Right - Image Collage */}
          <div className="relative">
            <div className="relative h-[450px]">
              {/* Small Image - Left */}
              <div className="absolute top-1/2 -translate-y-1/2 left-6 w-44 h-44 rounded-2xl overflow-hidden shadow-lg z-20 border-3 border-white">
                <Image
                  src="/abouts/6698a391aaacc42b2ee1e68e7ce285005f201b30.png"
                  alt="Team meeting"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Large Image - Right */}
              <div className="absolute top-6 right-6 w-100 h-100 rounded-2xl overflow-hidden shadow-lg z-10 border-3 border-gray-700">
                <Image
                  src="/abouts/6f6dc357dbb4f8c5e34b0a4a47ef1860a94a692b.png"
                  alt="Team professionals"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoAreWe;
