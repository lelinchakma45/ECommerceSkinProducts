import Image from 'next/image';

interface PageBackgroundProps {
  children: React.ReactNode;
  variant?: 'default' | 'minimal' | 'gradient';
}

const PageBackground = ({ children, variant = 'default' }: PageBackgroundProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Base Background */}
      <div
        className="absolute inset-0 -z-20 w-full h-full"
        style={{
          backgroundColor: '#f9f8f5',
        }}
      ></div>

      {/* Radial Gradient Backgrounds */}
      {/* Gradient 1 - Center (Medium) */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[100vh] h-[100vh]"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 199, 57, 0.08) 0%, rgba(255, 199, 57, 0.05) 30%, rgba(249, 248, 245, 0) 60%)',
        }}
      ></div>

      {/* Gradient 2 - Top Left (Small) */}
      <div
        className="absolute left-[10%] top-[15%] -z-10 w-[70vh] h-[70vh]"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 199, 57, 0.06) 0%, rgba(255, 199, 57, 0.04) 30%, rgba(249, 248, 245, 0) 60%)',
        }}
      ></div>

      {/* Gradient 3 - Top Right (Medium) */}
      <div
        className="absolute right-[10%] top-[20%] -z-10 w-[90vh] h-[90vh]"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 199, 57, 0.07) 0%, rgba(255, 199, 57, 0.05) 30%, rgba(249, 248, 245, 0) 60%)',
        }}
      ></div>

      {/* Gradient 4 - Bottom Left (Small) */}
      <div
        className="absolute left-[15%] bottom-[10%] -z-10 w-[65vh] h-[65vh]"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 199, 57, 0.05) 0%, rgba(255, 199, 57, 0.03) 30%, rgba(249, 248, 245, 0) 60%)',
        }}
      ></div>

      {/* Gradient 5 - Bottom Right (Medium) */}
      <div
        className="absolute right-[15%] bottom-[15%] -z-10 w-[95vh] h-[95vh]"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 199, 57, 0.07) 0%, rgba(255, 199, 57, 0.04) 30%, rgba(249, 248, 245, 0) 60%)',
        }}
      ></div>

      {/* Gradient 6 - Middle Left (Small) */}
      <div
        className="absolute left-0 top-1/3 -z-10 w-[60vh] h-[60vh]"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 199, 57, 0.05) 0%, rgba(255, 199, 57, 0.03) 30%, rgba(249, 248, 245, 0) 60%)',
        }}
      ></div>

      {/* Gradient 7 - Middle Right (Medium) */}
      <div
        className="absolute right-0 top-2/3 -z-10 w-[85vh] h-[85vh]"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 199, 57, 0.06) 0%, rgba(255, 199, 57, 0.04) 30%, rgba(249, 248, 245, 0) 60%)',
        }}
      ></div>

      {/* Background Decorative Elements */}
      {variant === 'default' && (
        <>
          {/* Left Image - Lotion */}
          <div className="absolute left-50 bottom-150 w-32 h-32 opacity-20 pointer-events-none -z-10 rotate-45">
            <Image
              src="/backgrounds/handwash.png"
              alt="Background handwash"
              fill
              className="object-contain"
            />
          </div>

          {/* Right Image - Oil */}
          <div className="absolute right-20 top-20 w-48 h-48 opacity-20 pointer-events-none -z-10 rotate-45">
            <Image
              src="/backgrounds/oil.png"
              alt="Background oil"
              fill
              className="object-contain"
            />
          </div>

          {/* Middle/Bottom Image - Handwash */}
          <div className="absolute right-100 top-200 w-32 h-32 opacity-20 pointer-events-none -z-10">
            <Image
              src="/backgrounds/lotion.png"
              alt="Background lotion"
              fill
              className="object-contain"
            />
          </div>
        </>
      )}

      {variant === 'gradient' && (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-blue-50 pointer-events-none" />
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default PageBackground;
