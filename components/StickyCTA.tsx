
import React from 'react';
import { UtensilsCrossed } from 'lucide-react';

const StickyCTA: React.FC = () => {
  const bookingUrl = "https://lin.ee/EwSR70X";

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <a 
        href={bookingUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-3 bg-hiking-green hover:bg-hiking-dark text-white px-8 py-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105"
      >
        <UtensilsCrossed className="w-5 h-5" />
        <span className="font-medium">預約山間席位</span>
      </a>
    </div>
  );
};

export default StickyCTA;
