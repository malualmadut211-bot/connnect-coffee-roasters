import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'tea', label: 'Tea & Juice' },
    { id: 'bakery', label: 'Bakery' },
  ];

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-20 bg-[#FDFBF7] min-h-screen">
      {/* Header */}
      <div className="bg-[#2C1A11] text-[#FDFBF7] py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 coffee-pattern"></div>
        <div className="relative z-10 px-4">
            <h1 className="font-serif text-5xl font-bold mb-4">Our Menu</h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
                Discover our selection of premium roasts, refreshing beverages, and fresh pastries.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#D98E2E] text-[#2C1A11] shadow-lg scale-105'
                  : 'bg-white border border-[#2C1A11]/10 text-[#5D4037] hover:border-[#D98E2E]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-16">
          {filteredItems.map((item) => (
            <div key={item.id} className="flex items-start gap-6 group">
                <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-2xl overflow-hidden shadow-md">
                    <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                </div>
                <div className="flex-1 border-b border-[#2C1A11]/10 pb-6 group-hover:border-[#D98E2E]/50 transition-colors">
                    <div className="flex justify-between items-baseline mb-2">
                        <h3 className="font-serif text-2xl font-bold text-[#2C1A11] group-hover:text-[#D98E2E] transition-colors">{item.name}</h3>
                        <span className="font-bold text-[#2C1A11] text-lg">{item.price}</span>
                    </div>
                    <p className="text-[#5D4037] leading-relaxed mb-3">{item.description}</p>
                    {item.isPopular && (
                        <span className="inline-block bg-[#F5E6D3] text-[#2C1A11] text-xs font-bold px-2 py-1 rounded">Popular Choice</span>
                    )}
                </div>
            </div>
          ))}
        </div>
        
        {/* Dietary Note */}
        <div className="mt-20 text-center p-8 bg-white rounded-3xl border border-[#2C1A11]/5">
            <h4 className="font-serif text-xl font-bold text-[#2C1A11] mb-2">Dietary Preferences?</h4>
            <p className="text-[#5D4037]">
                We offer oat milk, almond milk, and soy milk alternatives. Just ask our barista!
            </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;