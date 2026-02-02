import React from 'react';
import { ArrowRight, MapPin, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden coffee-pattern min-h-[90vh] flex items-center">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#D98E2E]/10 blur-3xl -z-10 rounded-l-full translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-0">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 space-y-8 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 bg-[#2C1A11]/5 px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-[#D98E2E] rounded-full animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest text-[#2C1A11] uppercase">Open Daily til 7:00 PM</span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#2C1A11] leading-tight">
              Crafted Coffee. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D98E2E] to-[#8D5524]">
                Roasted to Perfection.
              </span>
            </h1>
            
            <p className="text-lg text-[#5D4037] max-w-lg mx-auto md:mx-0 leading-relaxed">
              Experience the heart of Juba's coffee culture. From our signature roasts to our welcoming atmosphere, every cup connects you to something special.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Link to="/menu" className="w-full sm:w-auto px-8 py-4 bg-[#2C1A11] text-[#FDFBF7] rounded-full font-bold shadow-xl hover:shadow-2xl hover:bg-[#D98E2E] transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-2">
                <span>View Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-[#2C1A11]/10 text-[#2C1A11] rounded-full font-bold hover:border-[#2C1A11] transition-all flex items-center justify-center space-x-2">
                <span>Get Directions</span>
                <MapPin className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="pt-8 flex items-center justify-center md:justify-start space-x-8">
              <div>
                <p className="text-3xl font-serif font-bold text-[#2C1A11]">4.6</p>
                <div className="flex text-[#D98E2E]">★★★★★</div>
                <p className="text-xs text-[#5D4037]">Google Rating</p>
              </div>
              <div className="w-px h-12 bg-[#2C1A11]/10"></div>
              <div>
                <p className="text-3xl font-serif font-bold text-[#2C1A11]">100+</p>
                <p className="text-xs text-[#5D4037]">Daily Visitors</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 relative w-full max-w-lg md:max-w-none">
            {/* Main floating card */}
            <div className="relative bg-[#2C1A11] rounded-[2.5rem] p-8 md:p-12 shadow-2xl overflow-visible text-[#FDFBF7] mt-10 md:mt-0 transform rotate-1 hover:rotate-0 transition-transform duration-500">
               {/* Decorative background circle inside card */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#D98E2E]/20 rounded-full blur-2xl"></div>
               
               <div className="relative z-10 flex flex-col items-center">
                  <h3 className="font-serif text-3xl mb-2 text-[#D98E2E]">Signature Brew</h3>
                  <p className="text-sm opacity-80 mb-6 uppercase tracking-widest">Connect Special</p>
                  
                  {/* Floating Image */}
                  <div className="relative w-64 h-64 md:w-80 md:h-80 -my-10 transform hover:scale-105 transition-transform duration-500 drop-shadow-2xl">
                    <img 
                      src="https://raw.githubusercontent.com/malualmadut211-bot/ai-studio-media/fc0b9b8c19bbe86f1c88ff0a8b3da29e909dc8ae/hero.jpg.png" 
                      alt="Signature Coffee" 
                      className="w-full h-full object-contain drop-shadow-2xl"
                      style={{ filter: "drop-shadow(0px 20px 30px rgba(0,0,0,0.5))" }}
                    />
                  </div>
                  
                  <div className="mt-8 flex justify-end items-center w-full border-t border-white/10 pt-6">
                    <button className="bg-[#D98E2E] p-4 rounded-full text-[#2C1A11] hover:bg-white transition-colors shadow-lg">
                      <ArrowRight className="w-6 h-6" />
                    </button>
                  </div>
               </div>
            </div>

            {/* Floating small card */}
            <div className="absolute -bottom-8 -left-8 md:bottom-12 md:-left-12 bg-[#FDFBF7] p-4 rounded-2xl shadow-xl flex items-center space-x-4 max-w-xs animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-[#D98E2E]/10 p-3 rounded-full">
                <Coffee className="w-6 h-6 text-[#D98E2E]" />
              </div>
              <div>
                <p className="font-bold text-[#2C1A11]">Freshly Roasted</p>
                <p className="text-xs text-[#5D4037]">Small batch beans</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;