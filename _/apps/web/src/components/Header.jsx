import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navigationItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Operations", href: "/operations" },
    { name: "Vision & Mission", href: "/vision-mission" },
    { name: "Core Values", href: "/values" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 font-inter">
        {/* Rounded pill container */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-full shadow-lg border border-gray-200 dark:border-gray-700 px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="text-[20px] sm:text-[24px] font-semibold text-[#1B365D] dark:text-white/90 mr-8">
              EEPL
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative flex items-center space-x-1 text-[14px] xl:text-[16px] font-medium transition-all duration-150 ease-in-out
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B] focus-visible:ring-opacity-50 focus-visible:ring-offset-2
                    active:scale-95 whitespace-nowrap text-[#4B4B4B] dark:text-white/70 hover:text-[#1B365D] dark:hover:text-[#B8860B] active:text-[#2D5016] dark:active:text-[#B8860B]"
                >
                  <span>{item.name}</span>
                </a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 text-[#4B4B4B] dark:text-white/70 transition-all duration-150 ease-in-out hover:text-[#1B365D] dark:hover:text-[#B8860B] active:text-[#2D5016] dark:active:text-[#B8860B] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B] focus-visible:ring-opacity-50 focus-visible:ring-offset-2"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 lg:hidden w-80 max-w-[90vw]">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-4">
            <nav className="flex flex-col space-y-3">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="relative flex items-center space-x-2 text-[16px] font-medium transition-all duration-150 ease-in-out py-2 px-3 rounded-lg
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B] focus-visible:ring-opacity-50 focus-visible:ring-offset-2
                    active:scale-95 text-[#4B4B4B] dark:text-white/70 hover:text-[#1B365D] dark:hover:text-[#B8860B] hover:bg-gray-50 dark:hover:bg-gray-800 active:text-[#2D5016] dark:active:text-[#B8860B]"
                >
                  <span>{item.name}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
