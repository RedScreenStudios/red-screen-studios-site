import { useEffect, useRef, useState } from 'react';
import { Sparkles, TrendingUp, Globe, Megaphone } from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'AI-Powered Ad Production',
    description: 'Cinematic commercials generated at lightning speed with photorealistic quality.',
  },
  {
    icon: TrendingUp,
    title: 'Social Media Management',
    description: 'Captivating content that turns followers into fanatics and views into value.',
  },
  {
    icon: Globe,
    title: 'Premium Website Development',
    description: 'Stunning, high-performance websites that convert visitors into customers.',
  },
  {
    icon: Megaphone,
    title: 'Paid Digital Campaigns',
    description: 'Data-driven advertising strategies that maximize ROI and scale your business.',
  },
];

export default function ServicesSection() {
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
      className="relative py-32 md:py-40 px-6"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section heading */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Full-spectrum creative services powered by cutting-edge AI technology
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#0a0000] border border-[#C00000]/20 backdrop-blur-sm hover:border-[#C00000]/60 transition-all duration-500 hover:-translate-y-2 hover:glow-red ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Icon */}
              <div className="mb-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#C00000] to-[#D91E1E] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-semibold mb-4 text-white">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#C00000]/0 to-[#D91E1E]/0 group-hover:from-[#C00000]/10 group-hover:to-[#D91E1E]/5 rounded-2xl transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
