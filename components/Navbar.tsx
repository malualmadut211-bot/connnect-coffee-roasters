import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Coffee } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#2C1A11]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-[#2C1A11] rounded-full group-hover:bg-[#D98E2E] transition-colors duration-300">
                <Coffee className="h-6 w-6 text-[#FDFBF7]" />
            </div>
            <span className="font-serif text-xl font-bold text-[#2C1A11] tracking-wide">
              Connect Coffee Roasters
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 uppercase tracking-widest ${
                  isActive(link.path)
                    ? 'text-[#D98E2E] border-b-2 border-[#D98E2E]'
                    : 'text-[#2C1A11]/70 hover:text-[#2C1A11]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col items-center group">
              <a
                href="tel:0920389999"
                className="bg-[#2C1A11] text-[#FDFBF7] px-6 py-2 rounded-full font-medium hover:bg-[#D98E2E] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Order Now
              </a>
              <a href="tel:0920389999" className="text-[10px] font-bold text-[#2C1A11] mt-1 tracking-wider hover:text-[#D98E2E] transition-colors">
                0920 389 999
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-[#2C1A11] hover:text-[#D98E2E] focus:outline-none p-2"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#FDFBF7] border-b border-[#2C1A11]/10">
          <div className="px-4 pt-2 pb-6 space-y-2 shadow-inner">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-[#2C1A11]/5 text-[#D98E2E]'
                    : 'text-[#2C1A11]/80 hover:bg-[#2C1A11]/5 hover:text-[#2C1A11]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 flex flex-col items-center">
              <a
                href="tel:0920389999"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-[#2C1A11] text-[#FDFBF7] px-4 py-3 rounded-md font-bold hover:bg-[#D98E2E] transition-colors"
              >
                Order Now
              </a>
              <a href="tel:0920389999" className="text-sm font-bold text-[#2C1A11] mt-2 tracking-wider hover:text-[#D98E2E] transition-colors">
                0920 389 999
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;