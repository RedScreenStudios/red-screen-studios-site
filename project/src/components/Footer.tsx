import { Instagram, Youtube, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 bg-black border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img
            src="/Most Final..png"
            alt="Red Screen Studios"
            className="w-48 opacity-80 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500"
          />
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-8">
          <button
            className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#C0C0C0] hover:bg-gradient-to-br hover:from-[#C00000] hover:to-[#D91E1E] hover:text-white transition-all duration-300 hover:scale-110 cursor-pointer"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </button>
          <button
            className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#C0C0C0] hover:bg-gradient-to-br hover:from-[#C00000] hover:to-[#D91E1E] hover:text-white transition-all duration-300 hover:scale-110 cursor-pointer"
            aria-label="YouTube"
          >
            <Youtube className="w-5 h-5" />
          </button>
          <button
            className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#C0C0C0] hover:bg-gradient-to-br hover:from-[#C00000] hover:to-[#D91E1E] hover:text-white transition-all duration-300 hover:scale-110 cursor-pointer"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </button>
        </div>

        {/* Contact */}
        <div className="text-center mb-6">
          <a
            href="mailto:studiosredscreen@gmail.com"
            className="text-[#C0C0C0] hover:text-[#D91E1E] transition-colors duration-300 text-lg"
          >
            studiosredscreen@gmail.com
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Red Screen Studios. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
