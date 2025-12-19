
import React from 'react';
import { Mountain } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-hiking-dark py-20 text-hiking-cream">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center mb-8">
          <Mountain className="w-16 h-16 text-hiking-green" />
        </div>
        <h2 className="font-serif text-3xl mb-4">登高廚房</h2>
        <p className="text-hiking-sand uppercase tracking-[0.4em] text-xs mb-12">HIKING KITCHEN · MOUNTAIN FINE DINING</p>
        
        <div className="flex justify-center gap-12 mb-16 text-sm font-light">
          <a href="#" className="hover:text-hiking-sand transition">山系選物</a>
          <a href="#" className="hover:text-hiking-sand transition">訂席規章</a>
          <a href="#" className="hover:text-hiking-sand transition">隱私政策</a>
          <a href="#" className="hover:text-hiking-sand transition">團隊招募</a>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-hiking-cream/30 text-xs">
          <p>© {new Date().getFullYear()} 登高廚房. 踏過每一座山，嚐過每一口鮮.</p>
          <div className="mt-4 md:mt-0 flex gap-4">
            <p>Instagram</p>
            <p>Facebook</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
