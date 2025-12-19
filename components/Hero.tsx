
import React from 'react';
import { Mountain, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Cinematic Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=2560" 
          alt="Mountain Kitchen Background" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-hiking-dark/80 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-6">
        <div className="flex justify-center mb-6">
          <Mountain className="w-12 h-12 text-white/80" strokeWidth={1} />
        </div>
        <p className="text-white/80 tracking-[0.3em] font-light mb-4 uppercase text-sm md:text-base">
          Flavor from the altitude
        </p>
        <h1 className="font-serif text-5xl md:text-8xl text-white mb-8 tracking-wider">
          登高廚房
        </h1>
        <p className="text-white/90 text-lg md:text-2xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
          海拔與味覺的交會點。<br />
          讓每一份料理，都帶著山林的風與靈魂。
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button className="bg-hiking-green hover:bg-hiking-green/90 text-white font-medium py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl">
            探索山系食譜
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-medium py-4 px-10 rounded-full transition-all">
            預約山間席位
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce text-white/50">
        <ChevronDown className="w-8 h-8" />
      </div>
    </header>
  );
};

export default Hero;
