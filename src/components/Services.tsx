import React from 'react';
import { MessageSquare, Globe, Zap, Bot, Smartphone, Database } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: MessageSquare,
      title: 'WhatsApp Automation',
      description: 'Intelligent chatbots that handle customer support, order confirmations, and seamless integrations.',
      features: ['24/7 Customer Support', 'Order Management', 'Lead Qualification', 'Multi-language Support']
    },
    {
      icon: Globe,
      title: 'Website Design & Development',
      description: 'Responsive, SEO-ready, lightning-fast websites that convert visitors into customers.',
      features: ['Mobile-First Design', 'SEO Optimization', 'Performance Tuned', 'CMS Integration']
    },
    {
      icon: Zap,
      title: 'Custom Digital Solutions',
      description: 'Tailored APIs, dashboards, and integrations that streamline your business operations.',
      features: ['API Development', 'Data Dashboards', 'Third-party Integrations', 'Cloud Infrastructure']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Services That <span className="text-purple-600">Scale</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From WhatsApp automation to high-performance websites, I deliver solutions 
            that grow with your business and drive real results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 group hover:-translate-y-2"
              >
                <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors duration-300">
                  <IconComponent className="h-8 w-8 text-purple-600 group-hover:text-white transition-colors duration-300" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Technology Stack */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Built With Modern Technology</h3>
          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-400">
            <div className="flex items-center space-x-2">
              <Bot className="h-6 w-6" />
              <span className="font-medium">AI & ML</span>
            </div>
            <div className="flex items-center space-x-2">
              <Smartphone className="h-6 w-6" />
              <span className="font-medium">React Native</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="h-6 w-6" />
              <span className="font-medium">Next.js</span>
            </div>
            <div className="flex items-center space-x-2">
              <Database className="h-6 w-6" />
              <span className="font-medium">Node.js</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-6 w-6" />
              <span className="font-medium">WhatsApp API</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="h-6 w-6" />
              <span className="font-medium">AWS Cloud</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}