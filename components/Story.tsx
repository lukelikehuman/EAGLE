
import React from 'react';

const Story: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-hiking-cream">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -z-10 -top-10 -left-10 w-64 h-64 bg-hiking-sand/30 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1200" 
              alt="Our Story" 
              className="rounded-2xl shadow-2xl transform -rotate-2 hover:rotate-0 transition duration-700"
            />
            <div className="absolute bottom-8 right-8 bg-hiking-green text-white p-6 rounded-lg shadow-xl">
              <span className="text-4xl font-serif">3,952 m</span>
              <p className="text-sm opacity-80 uppercase tracking-widest mt-2">Peak Taste Inspiration</p>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="font-serif text-3xl md:text-5xl mb-8 leading-tight">
              在群山之間，<br />找回對食物最初的感動。
            </h2>
            <div className="space-y-6 text-hiking-dark/70 text-lg leading-relaxed">
              <p>
                「登高廚房」誕生於一次漫長的縱走。在那海拔三千公尺的寂靜中，主廚體悟到，最極致的美味並非繁雜的調味，而是身體與土地之間最純粹的對話。
              </p>
              <p>
                我們選用來自台灣在地山脈的當季食材，結合低溫熟成與煙燻技法，保留食材在自然中的野性與能量。無論是攀登後的補給，還是對於山林的嚮往，我們都在此為您呈現。
              </p>
              <div className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-hiking-brown"></div>
                  <span className="font-serif italic text-hiking-brown">Chef & Alpinist, Wade Yang</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
