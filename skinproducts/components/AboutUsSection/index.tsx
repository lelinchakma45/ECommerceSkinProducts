import Image from 'next/image';

const AboutUsSection = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image Collage */}
          <div className="relative">
            <div className="relative h-[450px]"  data-aos="fade-right">
              {/* Main/Base Image - Top Left */}
              <div className="absolute top-6 left-6 w-100 h-100 rounded-2xl overflow-hidden shadow-lg z-10 border-3 border-gray-700">
                <Image
                  src="/abouts/41b351bb78b32deb3c373d9a6d0704dbb2b8fadf.png"
                  alt="About us team"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Second Image - Center Right */}
              <div className="absolute top-1/2 -translate-y-1/2 right-6 w-44 h-44 rounded-2xl overflow-hidden shadow-lg z-20 border-3 border-white">
                <Image
                  src="/abouts/6698a391aaacc42b2ee1e68e7ce285005f201b30.png"
                  alt="About us team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900" data-aos="fade-left">
              About us
            </h2>
            <p className="text-gray-600 leading-relaxed" data-aos="fade-left" data-aos-delay="100">
              At e-shopping, we are driven by a passion to deliver excellence and create meaningful solutions for our clients. Founded on the principles of innovation, integrity, and collaboration, we have established ourselves as a trusted partner across industries.
            </p>
            <p className="text-gray-600 leading-relaxed" data-aos="fade-left" data-aos-delay="200">
              Our journey began with a vision to empower businesses and individuals by providing tailored services that address unique challenges. Over the years, our commitment to quality and customer satisfaction has helped us build lasting relationships and achieve remarkable milestones.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
