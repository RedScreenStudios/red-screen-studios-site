import { useEffect, useRef, useState } from 'react';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0000] to-black" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              Where <span className="text-gradient">Technology</span> Meets Emotion.
            </h2>
            <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed">
              Red Screen Studios redefines creative production. Using our most powerful AI engines,
              we transform concepts into cinematic visuals — <span className="text-[#C00000] font-medium">20x more cost-effective, 9x faster,</span> and infinitely more captivating.
            </p>
          </div>

          {/* Image */}
          <div className={`relative h-96 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <img
              src="/below hero.jpg"
              alt="Red Screen Studios Technology"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#C00000]/10 to-transparent rounded-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
