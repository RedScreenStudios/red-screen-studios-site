import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Dark ambient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-black" />

      {/* Subtle dark glow for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-[#1a1a1a] to-transparent opacity-40 blur-[100px]" />

      {/* Glassmorphic container */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div
          className={`relative p-12 md:p-16 lg:p-20 rounded-3xl transition-all duration-1500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
          style={{
            background: 'linear-gradient(135deg, rgba(192, 192, 192, 0.08) 0%, rgba(128, 128, 128, 0.05) 100%)',
            backdropFilter: 'blur(40px)',
            WebkitBackdropFilter: 'blur(40px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.6), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
          }}
        >
          {/* Subtle reflection effect */}
          <div
            className="absolute inset-0 rounded-3xl opacity-30"
            style={{
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.03) 0%, transparent 50%, rgba(255, 255, 255, 0.01) 100%)',
            }}
          />

          {/* Headline */}
          <h1
            className={`relative z-10 text-5xl md:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ lineHeight: '1.1' }}
          >
            Create. Capture. <span className="text-gradient">Captivate.</span>
          </h1>

          {/* Subtext */}
          <p
            className={`relative z-10 text-lg md:text-xl lg:text-2xl text-gray-300 font-light max-w-4xl mx-auto transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            We craft cinematic ads, websites, and AI-powered storytelling designed to elevate brands and drive engagement through strategic social media marketing.
          </p>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full blur-sm animate-float-slow" />
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-white/15 rounded-full blur-sm animate-float-slower" />
        <div className="absolute bottom-1/3 left-1/2 w-2.5 h-2.5 bg-white/10 rounded-full blur-sm animate-float-slowest" />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
