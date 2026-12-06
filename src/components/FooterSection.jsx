import React from 'react';
import { Heart } from 'lucide-react';

export default function FooterSection({ footer, couple }) {
  return (
    <div className="text-center pt-4 pb-12 space-y-4">
      {/* Wave Flourish */}
      <div className="flex justify-center py-2 opacity-80">
        <svg width="120" height="24" viewBox="0 0 120 24" fill="none">
          <path
            d="M10 12C20 6 30 18 40 12C50 6 60 18 70 12C80 6 90 18 100 12"
            stroke="#D9A760"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="60" cy="12" r="3" fill="#D9A760" />
          <circle cx="5" cy="12" r="2" fill="#D9A760" />
          <circle cx="115" cy="12" r="2" fill="#D9A760" />
        </svg>
      </div>

      <p className="font-serif text-xl sm:text-2xl italic font-light text-[#FDF4EC]">
        {footer.heading}
      </p>

      <p className="font-serif text-base text-[#D9A760] tracking-wider">
        {couple.groom.name} & {couple.bride.name}
      </p>

      <div className="pt-4 flex items-center justify-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#D8B2A6]">
        <span>Made with</span>
        <Heart className="w-3 h-3 text-[#D9A760] fill-[#A31634]" />
        <span>for family & friends</span>
      </div>
    </div>
  );
}
