import React from 'react';
import { MessageCircle, Mail, Twitter, Linkedin, Github } from 'lucide-react';
import { personalConfig } from '../config/personal';

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <span className="text-2xl font-black text-purple-400">{personalConfig.brand.name.split(' ')[0]}</span>
              <span className="text-2xl font-bold ml-1 bg-gradient-to-r from-purple-300 to-purple-100 bg-clip-text text-transparent">{personalConfig.brand.name.split(' ')[1]}</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              {personalConfig.brand.description}
            </p>
            <div className="flex space-x-4">
              <a 
                href={personalConfig.contact.whatsappUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-xl flex items-center justify-center transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a 
                href={`mailto:${personalConfig.contact.email}`}
                className="w-10 h-10 bg-purple-600 hover:bg-purple-700 rounded-xl flex items-center justify-center transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a 
                href={personalConfig.social.twitter}
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center justify-center transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href={personalConfig.social.linkedin}
                className="w-10 h-10 bg-blue-800 hover:bg-blue-900 rounded-xl flex items-center justify-center transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href={personalConfig.social.github}
                className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-xl flex items-center justify-center transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('experience')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Experience
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-300">WhatsApp Automation</li>
              <li className="text-gray-300">Web Development</li>
              <li className="text-gray-300">Custom Solutions</li>
              <li className="text-gray-300">API Integration</li>
              <li className="text-gray-300">SEO Optimization</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Hardy Dev. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-purple-400 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}