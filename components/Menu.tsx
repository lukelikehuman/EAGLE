
import React from 'react';
import { Flame, Leaf, Wind } from 'lucide-react';

const Menu: React.FC = () => {
  const items = [
    {
      icon: <Flame className="w-6 h-6" />,
      title: "柴燒獵人餐盤",
      height: "1,200m",
      desc: "選用在地野放山豬，搭配相思木慢火煙燻，佐以高山原味時蔬與香草根莖。",
      price: "NT$ 880"
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "森林松針炊飯",
      height: "2,500m",
      desc: "以古法柴火慢炊，帶有淡淡松木香氣，配上多種野菇與現磨山葵根，是能量與平衡的體現。",
      price: "NT$ 620"
    },
    {
      icon: <Wind className="w-6 h-6" />,
      title: "雲霧鮮魚湯",
      height: "3,000m",
      desc: "清澈甘甜的山泉水基底，搭配高冷淡水魚鮮與自製發酵酸白菜，為攀登後的靈魂暖心。",
      price: "NT$ 550"
    }
  ];

  return (
    <section className="py-24 bg-hiking-dark text-hiking-cream overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl mb-4 text-white">山系旬味</h2>
            <p className="text-hiking-sand uppercase tracking-widest text-sm">Seasonal Mountain Menu</p>
          </div>
          <div className="max-w-md text-right">
            <p className="text-hiking-cream/60">
              每一道菜色皆對應不同的山區高度，依照食材在該氣候下的生命力進行編排。
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div key={index} className="group relative bg-white/5 p-8 rounded-sm border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
              <div className="flex justify-between items-start mb-12">
                <div className="p-3 bg-hiking-green rounded-full text-white">
                  {item.icon}
                </div>
                <span className="font-serif text-hiking-sand text-xl">{item.height}</span>
              </div>
              <h3 className="text-2xl font-serif mb-4 text-white">{item.title}</h3>
              <p className="text-hiking-cream/50 leading-relaxed mb-8">
                {item.desc}
              </p>
              <div className="flex justify-between items-center border-t border-white/10 pt-6">
                <span className="font-bold text-xl">{item.price}</span>
                <button className="text-hiking-sand hover:text-white transition-colors flex items-center gap-2 text-sm uppercase tracking-widest">
                  詳情 / 預約
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
