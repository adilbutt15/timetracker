import React from 'react';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

const Navbar = () => {
  const { cart, favorites, getCartItemsCount } = useApp();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const navButtonClasses =
    "relative text-gray-600 font-medium transition-all duration-300 cursor-pointer " +
    "before:content-[''] before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] " +
    "before:bg-amber-500 before:transition-all before:duration-300 " +
    "hover:text-amber-500 hover:before:w-full";

  return (
    <nav className="bg-white text-gray-800 sticky top-0 z-50 shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div
          onClick={() => scrollToSection('home')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center overflow-hidden">
            <img
              src="/watchhub.png"
              alt="TimeTrackers Hub Logo"
              className="w-8 h-8 object-contain"
            />
          </div>
          <span className="text-xl font-bold text-gray-800 group-hover:text-amber-500 transition-colors duration-300">
            TimeTracker Hub
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection('home')} className={navButtonClasses}>Home</button>
          <button onClick={() => scrollToSection('best-selling')} className={navButtonClasses}>Best Selling</button>
          <button onClick={() => scrollToSection('about')} className={navButtonClasses}>About</button>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <button className="relative text-gray-600 hover:text-red-500 transition-all duration-300 cursor-pointer hover:scale-110">
            <FaHeart className="text-xl" />
            {favorites.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {favorites.length}
              </span>
            )}
          </button>

          <button
            onClick={() => scrollToSection('cart')}
            className="relative text-gray-600 hover:text-amber-500 transition-all duration-300 cursor-pointer hover:scale-110"
          >
            <FaShoppingCart className="text-xl" />
            {getCartItemsCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {getCartItemsCount()}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex justify-center space-x-6 mt-4 pt-4 border-t border-gray-200">
        <button onClick={() => scrollToSection('home')} className={navButtonClasses + " text-sm"}>Home</button>
        <button onClick={() => scrollToSection('best-selling')} className={navButtonClasses + " text-sm"}>Watches</button>
        <button onClick={() => scrollToSection('cart')} className={navButtonClasses + " text-sm"}>Cart</button>
      </div>
    </nav>
  );
};

export default Navbar;
