import { useEffect, useRef, useState } from 'react';

const portfolioItems = [
  {
    title: '',
    subtitle: '',
    image: '/Final worked with.png',
  },
  {
    title: 'Esthemax U.S',
    subtitle: 'AI Ad Production',
    image: '/Esthemax.jpg',
  },
  {
    title: 'Luxury Brand Campaign',
    subtitle: 'AI Creative Direction',
    image: '/premium.jpg',
  },
  {
    title: 'Tech Startup Launch',
    subtitle: 'Website & Digital Strategy',
    image: '/lumex main.PNG',
  },
];

export default function PortfolioSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
        {/* Section heading */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The <span className="text-gradient">Red Standard</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Works that shaped our reputation for bold, refined storytelling.
          </p>
        </div>

        {/* Portfolio grid - masonry style */}
        <div className="grid md:grid-cols-2 gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl transition-all duration-1000 ${
                index % 3 === 0 ? 'md:row-span-2 h-[500px]' : 'h-[400px]'
              } ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={`${item.title} ${item.subtitle}`}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-500" />

              {/* Content overlay - Always visible */}
              {item.title && (
                <div className="absolute inset-0 p-8 flex flex-col justify-end transition-all duration-500 opacity-100">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white drop-shadow-lg">
                    {item.title}
                  </h3>
                  <p className="text-lg text-gray-200 drop-shadow-md">
                    {item.subtitle}
                  </p>
                </div>
              )}

              {/* Hover border glow */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C00000]/50 rounded-2xl transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
