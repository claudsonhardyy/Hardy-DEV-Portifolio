import React, { useState, useEffect } from 'react';
import { MessageCircle, Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
import { personalConfig } from '../config/personal';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div 
            className="text-2xl font-bold cursor-pointer"
            onClick={() => scrollToSection('home')}
          >
            <span className="text-primary-800 font-black">Hardy</span>
            <span className={`ml-1 ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              Dev
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('services')}
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isScrolled ? 'text-gray-700' : 'text-gray-200 hover:text-white'
              }`}
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isScrolled ? 'text-gray-700' : 'text-gray-200 hover:text-white'
              }`}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('experience')}
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isScrolled ? 'text-gray-700' : 'text-gray-200 hover:text-white'
              }`}
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isScrolled ? 'text-gray-700' : 'text-gray-200 hover:text-white'
              }`}
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isScrolled ? 'text-gray-700' : 'text-gray-200 hover:text-white'
              }`}
            >
              Contact
            </button>
            
            <Button 
              variant="primary" 
              size="sm"
              icon={MessageCircle}
              href={personalConfig.contact.whatsappUrl}
              target="_blank"
            >
              Talk on WhatsApp
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('services')}
                className="text-left text-gray-700 hover:text-primary-600 py-2"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 hover:text-primary-600 py-2"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className="text-left text-gray-700 hover:text-primary-600 py-2"
              >
                Experience
              </button>
              <button 
                onClick={() => scrollToSection('portfolio')}
                className="text-left text-gray-700 hover:text-primary-600 py-2"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 hover:text-primary-600 py-2"
              >
                Contact
              </button>
              
              <Button 
                variant="primary" 
                icon={MessageCircle}
                href={personalConfig.contact.whatsappUrl}
                target="_blank"
                className="w-full justify-center mt-4"
              >
                Talk on WhatsApp
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}