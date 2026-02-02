import React from 'react';
import { MENU_ITEMS } from '../constants';

const MenuSection: React.FC = () => {
  // Group items by category (using existing constants as placeholders since explicit text was missing)
  const categories = Array.from(new Set(MENU_ITEMS.map(item => item.category)));

  const getCategoryTitle = (cat: string) => {
    switch(cat) {
        case 'coffee': return 'Coffee';
        case 'tea': return 'Tea & Refreshments';
        case 'bakery': return 'Bakery & Pastries';
        default: return cat;
    }
  };

  return (
    <section className="py-20 bg-[#FDFBF7]" id="full-menu">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-[#2C1A11] mb-4">Our Menu</h2>
          <div className="w-20 h-1 bg-[#D98E2E] mx-auto rounded-full mb-6"></div>
          <p className="text-[#5D4037] italic">Freshly prepared, locally roasted.</p>
        </div>

        {categories.map(category => (
            <div key={category} className="mb-14">
                <h3 className="font-serif text-2xl font-bold text-[#2C1A11] mb-8 border-b-2 border-[#D98E2E]/20 pb-2 uppercase tracking-widest inline-block">
                    {getCategoryTitle(category)}
                </h3>
                <div className="space-y-8">
                    {MENU_ITEMS.filter(item => item.category === category).map(item => (
                        <div key={item.id} className="group">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between w-full mb-1">
                                <div className="flex items-center gap-3">
                                    <h4 className="font-bold text-[#2C1A11] text-xl group-hover:text-[#D98E2E] transition-colors">{item.name}</h4>
                                    {item.isPopular && (
                                        <span className="text-[10px] font-bold bg-[#D98E2E] text-white px-2 py-0.5 rounded-full uppercase tracking-wide">
                                            Popular
                                        </span>
                                    )}
                                </div>
                            </div>
                            <p className="text-[#5D4037]/80 text-sm leading-relaxed max-w-xl">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </section>
  );
};
export default MenuSection;