import React from 'react';
import { MENU_ITEMS } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

const MenuPreview: React.FC = () => {
  const popularItems = MENU_ITEMS.filter(item => item.isPopular);

  return (
    <section className="py-24 bg-[#2C1A11] text-[#FDFBF7] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
         <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
         <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#D98E2E] blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-[#D98E2E] font-bold tracking-widest uppercase text-sm">Our Favorites</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mt-2">Trending Now</h2>
          </div>
          <Link to="/menu" className="flex items-center space-x-2 text-[#D98E2E] font-bold hover:text-white transition-colors group">
            <span>View Full Menu</span>
            <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularItems.slice(0, 3).map((item) => (
            <div key={item.id} className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:border-[#D98E2E]/50 transition-all duration-300 hover:bg-white/10 group">
              <div className="relative mb-6 h-64 w-full rounded-2xl overflow-hidden shadow-lg">
                 <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                 />
                 <div className="absolute top-4 right-4 bg-[#D98E2E] text-[#2C1A11] text-xs font-bold px-3 py-1 rounded-full flex items-center">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    Popular
                 </div>
              </div>
              
              <h3 className="font-serif text-2xl font-bold mb-2">{item.name}</h3>
              <p className="text-[#FDFBF7]/60 text-sm mb-6 line-clamp-2">{item.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-[#D98E2E]">{item.price}</span>
                <button className="bg-white text-[#2C1A11] p-3 rounded-full hover:bg-[#D98E2E] transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;