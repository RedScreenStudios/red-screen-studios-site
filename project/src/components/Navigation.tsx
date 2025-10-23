import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToShowcase = () => {
    const showcaseSection = document.getElementById('showcase-section');
    if (showcaseSection) {
      showcaseSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`relative rounded-full backdrop-blur-xl border transition-all duration-300 ${
            scrolled
              ? 'bg-black/40 border-white/10 shadow-lg shadow-black/20'
              : 'bg-black/20 border-white/5'
          }`}
          style={{
            background: scrolled
              ? 'rgba(10, 10, 10, 0.4)'
              : 'linear-gradient(135deg, rgba(192, 192, 192, 0.05) 0%, rgba(128, 128, 128, 0.03) 100%)',
          }}
        >
          <div className="flex items-center justify-between px-6 py-4">
            {/* Brand Name */}
            <div className="font-semibold text-lg tracking-tight">
              <span className="text-[#C00000]">RedScreen</span>{' '}
              <span className="text-white">Studios</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={scrollToShowcase}
                className="px-6 py-2.5 text-white/90 hover:text-white text-sm font-medium rounded-full border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-300"
              >
                Explore
              </button>
              <a
                href="https://calendly.com/studiosredscreen/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-gradient-to-r from-[#C00000] to-[#D91E1E] text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-red-900/50 transition-all duration-300 hover:scale-105"
              >
                Book a Call
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
