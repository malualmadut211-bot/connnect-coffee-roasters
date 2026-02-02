import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-6 order-2 lg:order-1">
                <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#2C1A11]">Our Story</h2>
                <div className="w-24 h-1.5 bg-[#D98E2E]"></div>
                <p className="text-lg text-[#5D4037] leading-relaxed">
                    Connect Coffee Roasters Juba was born from a simple passion: to bring world-class specialty coffee to the heart of South Sudan. Located in the vibrant Kololo district, we recognized a need for a space that offered not just exceptional coffee, but a sanctuary for community and connection.
                </p>
                <p className="text-lg text-[#5D4037] leading-relaxed">
                    Our beans are sourced from the finest growers and roasted locally to ensure peak freshness. Every cup we serve is a testament to our dedication to quality, from the bean selection to the final pour.
                </p>
            </div>
            <div className="order-1 lg:order-2 relative">
                <div className="w-full aspect-[4/5] bg-[#2C1A11] rounded-[3rem] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700">
                    <img src="https://raw.githubusercontent.com/malualmadut211-bot/ai-studio-media/fc0b9b8c19bbe86f1c88ff0a8b3da29e909dc8ae/abou.jpg.png" alt="Connect Coffee Roasters Team" className="w-full h-full object-cover opacity-90" />
                </div>
            </div>
        </div>

        {/* Mission */}
        <div className="bg-[#2C1A11] text-[#FDFBF7] rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden mb-24">
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                <h3 className="font-serif text-3xl md:text-4xl font-bold">More Than Just a Coffee Shop</h3>
                <p className="text-xl leading-relaxed text-white/80">
                    "We strive to create an atmosphere where business deals are closed, friendships are forged, and solitary moments are cherished. Connect Coffee is your home away from home."
                </p>
            </div>
             {/* Abstract circles */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#D98E2E] rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#D98E2E] rounded-full blur-3xl opacity-20"></div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { title: 'Quality', desc: 'We never compromise. Our beans are specialty grade, roasted to highlight their unique profiles.' },
                { title: 'Community', desc: 'We are a hub for Juba’s locals and visitors. A place to meet, work, and relax.' },
                { title: 'Service', desc: 'Prompt, professional, and friendly. We value your time and your experience.' }
            ].map((value, idx) => (
                <div key={idx} className="bg-white p-10 rounded-2xl shadow-sm border-t-4 border-[#D98E2E]">
                    <h4 className="font-serif text-2xl font-bold text-[#2C1A11] mb-4">{value.title}</h4>
                    <p className="text-[#5D4037]">{value.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default About;