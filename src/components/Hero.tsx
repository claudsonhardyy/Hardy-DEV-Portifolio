import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { personalConfig } from '../config/personal';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Hero Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
            <span className="text-primary-200 font-black">Hardy</span>
            <span className="bg-gradient-to-r from-primary-300 to-primary-100 bg-clip-text text-transparent font-medium"> Dev</span>
            <br />
            <span className="text-3xl sm:text-4xl lg:text-5xl font-medium text-purple-100">
              {personalConfig.brand.tagline}
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-purple-100 mb-12 leading-relaxed max-w-3xl mx-auto">
            {personalConfig.brand.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              variant="primary" 
              size="lg"
              icon={MessageCircle}
              href={personalConfig.contact.whatsappUrl}
              target="_blank"
              className="w-full sm:w-auto text-lg font-semibold"
            >
              Talk on WhatsApp
            </Button>
            
            <Button 
              variant="ghost" 
              size="lg"
              icon={ArrowRight}
              onClick={() => scrollToSection('portfolio')}
              className="w-full sm:w-auto text-lg font-semibold bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
            >
              See Projects
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-purple-400/30">
            <p className="text-purple-200 text-sm mb-6">Trusted by growing businesses</p>
            <div className="flex flex-wrap justify-center items-center gap-8 text-purple-300">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">+200</div>
                <div className="text-sm">hours of practice in programming and web development</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">+10</div>
                <div className="text-sm">study and practice projects carried out</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">+5</div>
                <div className="text-sm">constantly learning technologies</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}