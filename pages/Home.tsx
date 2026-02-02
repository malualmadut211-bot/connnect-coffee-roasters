import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CollapsibleMenu from '../components/CollapsibleMenu';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      <Hero />
      <CollapsibleMenu />
      <Features />
      
      {/* Short About Section */}
      <section className="py-20 bg-[#F5E6D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 relative">
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                    <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop" alt="Coffee Shop Interior" className="w-full h-auto object-cover" />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-4 border-[#2C1A11] rounded-3xl -z-0 transform -rotate-3"></div>
            </div>
            <div className="flex-1 space-y-6">
                <h2 className="font-serif text-4xl font-bold text-[#2C1A11]">A Place to Connect</h2>
                <p className="text-[#5D4037] text-lg leading-relaxed">
                    Located in the bustling Goshen House, Connect Coffee Roasters is more than just a cafe. It's a sanctuary for coffee lovers in Juba. We believe in the power of a great cup to bring people together.
                </p>
                <p className="text-[#5D4037] text-lg leading-relaxed">
                    Whether you're here for a quick morning pick-me-up or a relaxed afternoon meeting, our team is dedicated to serving you with warmth and professionalism.
                </p>
                <Link to="/about" className="inline-block border-b-2 border-[#D98E2E] text-[#2C1A11] font-bold pb-1 hover:text-[#D98E2E] transition-colors">
                    Read Our Story
                </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <span className="text-[#D98E2E] font-bold tracking-widest uppercase text-sm">Testimonials</span>
                <h2 className="font-serif text-4xl font-bold text-[#2C1A11] mt-2">What Our Guests Say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {REVIEWS.map((review) => (
                    <div key={review.id} className="bg-[#FDFBF7] p-8 rounded-2xl shadow-sm border border-[#2C1A11]/5 flex flex-col">
                        <div className="flex text-[#D98E2E] mb-4">
                            {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-current" />
                            ))}
                        </div>
                        <Quote className="w-10 h-10 text-[#2C1A11]/10 mb-4" />
                        <p className="text-[#5D4037] italic mb-6 flex-grow">"{review.text}"</p>
                        <div className="mt-auto">
                            <p className="font-bold text-[#2C1A11]">{review.author}</p>
                            <p className="text-xs text-[#5D4037]/60">{review.date}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-12 text-center">
                 <div className="inline-block bg-[#2C1A11] text-[#FDFBF7] px-6 py-2 rounded-full text-sm font-medium">
                    Overall Rating: <strong>4.6/5.0</strong>
                 </div>
            </div>
        </div>
      </section>

      {/* Quick Location Map Strip - Grayscale removed */}
      <section className="h-96 w-full relative">
        <iframe 
            src="https://maps.google.com/maps?q=4.854070478919009,31.583277484853443&z=15&output=embed"
            width="100%" 
            height="100%" 
            style={{border:0}} 
            allowFullScreen={true} 
            loading="lazy" 
            title="Location Map"
            className="transition-all duration-500"
        ></iframe>
        <div className="absolute bottom-8 left-8 bg-white p-6 rounded-xl shadow-lg max-w-sm hidden md:block">
            <h3 className="font-serif font-bold text-xl text-[#2C1A11] mb-2">Visit Us</h3>
            <p className="text-sm text-[#5D4037]">Kololo, Airport Road, Goshen House.</p>
            <Link to="/contact" className="mt-4 text-[#D98E2E] text-sm font-bold flex items-center">
                Get Directions <span className="ml-1">→</span>
            </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;