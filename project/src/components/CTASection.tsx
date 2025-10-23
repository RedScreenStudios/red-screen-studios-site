import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6 overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#C00000] via-[#8B0000] to-black" />

      {/* Parallax glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D91E1E] opacity-30 blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C00000] opacity-30 blur-[120px] animate-pulse delay-1000" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Let's Create Something <br />
            <span className="text-white">Unforgettable</span>
          </h2>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-gray-200 font-light mb-12 max-w-3xl mx-auto">
            Transform your brand with cinematic storytelling that captivates and converts
          </p>

          {/* CTA Button */}
          <a
            href="https://calendly.com/studiosredscreen/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-12 py-6 bg-white text-black text-lg font-semibold rounded-full hover:glow-silver transition-all duration-300 hover:scale-105"
          >
            Book a Call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
