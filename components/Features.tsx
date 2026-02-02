import React from 'react';
import { SERVICES } from '../constants';

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#2C1A11] mb-4">Why Choose Connect Coffee?</h2>
          <div className="w-20 h-1 bg-[#D98E2E] mx-auto rounded-full"></div>
          <p className="mt-4 text-[#5D4037] max-w-2xl mx-auto">
            More than just coffee, we provide a space for connection, productivity, and relaxation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="group p-8 rounded-2xl bg-[#FDFBF7] border border-[#2C1A11]/5 hover:border-[#D98E2E]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 bg-[#2C1A11] rounded-2xl flex items-center justify-center text-[#D98E2E] mb-6 group-hover:bg-[#D98E2E] group-hover:text-[#2C1A11] transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-[#2C1A11] mb-3">{service.title}</h3>
              <p className="text-[#5D4037] text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;