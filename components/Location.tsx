
import React from 'react';
import { MapPin, Compass } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row bg-hiking-dark rounded-2xl overflow-hidden shadow-2xl">
          <div className="w-full md:w-1/2 h-[400px] grayscale contrast-125 opacity-80">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.0763261765!2d120.2935182!3d22.6587518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x346e0542873c3ce7%3A0x29416a065931597c!2z5Y-N5L2c55So5Yqb6KiT57e056m66Zq0!5e0!3m2!1szh-TW!2stw!4v1711234567890!5m2!1szh-TW!2stw" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Hiking Kitchen Location"
            ></iframe>
          </div>
          <div className="w-full md:w-1/2 p-12 flex flex-col justify-center text-white">
            <Compass className="w-12 h-12 text-hiking-sand mb-8" />
            <h3 className="font-serif text-3xl mb-6">尋找登高座標</h3>
            <div className="space-y-4 text-hiking-cream/70 mb-10">
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 flex-shrink-0 text-hiking-sand" />
                <p>804 高雄市鼓山區美術東五路 61 號 2 樓</p>
              </div>
              <p className="pl-9 leading-relaxed">
                鄰近柴山龍泉寺登山口，是您下山後的最佳能量休憩站。
              </p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-lg">
              <p className="text-sm italic">
                「為了確保每位客人的體驗品質，我們採全預約制。每日僅接待 12 位登高饕客，請提早完成預約。」
              </p>
            </div>
            <button className="mt-10 w-full py-4 bg-hiking-sand hover:bg-white text-hiking-dark font-bold transition-all duration-300">
              立即取得席位
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
