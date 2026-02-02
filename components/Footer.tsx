import React from 'react';
import { Facebook, MapPin, Phone, Clock } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

// Custom TikTok Icon Component since it might not be in the imported version of lucide-react
const TiktokIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C1A11] text-[#FDFBF7] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold tracking-wide">Connect Coffee</h3>
            <p className="text-[#FDFBF7]/70 text-sm leading-relaxed max-w-xs">
              Crafting community through coffee. Experience the finest beans, roasted with care in the heart of Juba.
            </p>
            <div className="flex space-x-4 pt-2">
              <a 
                href="https://www.facebook.com/share/1DT6yL997y/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 bg-white/5 rounded-full hover:bg-[#D98E2E] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.tiktok.com/@connectcoffee_juba?is_from_webapp=1&sender_device=pc" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 bg-white/5 rounded-full hover:bg-[#D98E2E] transition-colors"
              >
                <TiktokIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Contact */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg font-semibold text-[#D98E2E]">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-[#FDFBF7]/80">
                <MapPin className="w-5 h-5 mt-1 shrink-0 text-[#D98E2E]" />
                <span className="text-sm">
                  {BUSINESS_DETAILS.address},<br />
                  {BUSINESS_DETAILS.city}
                </span>
              </div>
              <div className="flex items-center space-x-3 text-[#FDFBF7]/80">
                <Phone className="w-5 h-5 text-[#D98E2E]" />
                <a href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} className="text-sm hover:text-[#D98E2E]">
                  {BUSINESS_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-[#FDFBF7]/80">
                <Clock className="w-5 h-5 text-[#D98E2E]" />
                <span className="text-sm">{BUSINESS_DETAILS.hours}</span>
              </div>
            </div>
          </div>

          {/* Newsletter / Links */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg font-semibold text-[#D98E2E]">Stay Connected</h4>
            <p className="text-[#FDFBF7]/70 text-sm">
              Subscribe to get latest updates on new roasts and events.
            </p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#D98E2E] text-white placeholder-white/40"
              />
              <button className="bg-[#D98E2E] text-[#2C1A11] px-4 py-3 rounded-lg font-bold text-sm hover:bg-[#FFF] transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#FDFBF7]/40">
          <p>&copy; {new Date().getFullYear()} Connect Coffee Roasters Juba. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#FDFBF7]">Privacy Policy</a>
            <a href="#" className="hover:text-[#FDFBF7]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;