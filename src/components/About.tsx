import React from 'react';
import { Search, Hammer, RotateCcw, CheckCircle } from 'lucide-react';
import { personalConfig } from '../config/personal';

export function About() {
  const process = [
    {
      icon: Search,
      title: 'Discovery',
      description: 'Understanding your business needs, goals, and challenges to create the perfect solution.'
    },
    {
      icon: Hammer,
      title: 'Build',
      description: 'Developing robust, scalable solutions using modern technologies and best practices.'
    },
    {
      icon: RotateCcw,
      title: 'Iterate',
      description: 'Continuous improvement and optimization based on real-world usage and feedback.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Bio */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">
              Hi, I'm <span className="text-purple-600 font-black notranslate">{personalConfig.brand.owner}</span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                I'm a full-stack developer specializing in automation and web experiences 
                that help businesses scale efficiently. Based in {personalConfig.brand.location}, 
                I've helped companies streamline their operations and grow their revenue.
              </p>
              
              <p>
                My expertise lies in creating intelligent WhatsApp automations that handle 
                customer interactions 24/7, building lightning-fast websites that convert, 
                and developing custom solutions that solve real business problems.
              </p>
              
              <p>
                I believe in building long-term partnerships with my clients, delivering 
                solutions that not only work today but scale as your business grows.
              </p>
            </div>

            {/* Trust Markers */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 font-medium">Experience on automations</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 font-medium">Projects Delivered</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 font-medium">24/7 Support</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 font-medium">Money-back Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column - Process */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center lg:text-left">
              My Approach
            </h3>
            
            <div className="space-y-8">
              {process.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <IconComponent className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        {index + 1}. {step.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-12 p-6 bg-purple-50 rounded-2xl">
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Ready to get started?
              </h4>
              <p className="text-gray-600 mb-4">
                Let's discuss how I can help scale your business with automation and web solutions.
              </p>
              <a
                href={personalConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-purple-600 font-semibold hover:text-purple-700 transition-colors"
              >
                Start a conversation →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}