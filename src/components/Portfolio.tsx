import React, { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Button } from './ui/Button';
import { personalConfig } from '../config/personal';

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  
  const categories = ['All', 'Automation', 'Web', 'Custom'];
  
  const filteredProjects = activeFilter === 'All' 
    ? portfolioData 
    : portfolioData.filter(project => project.category === activeFilter);

  const toggleExpanded = (projectId: string) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Recent <span className="text-purple-600">Work</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real projects, real results. See how I've helped businesses automate 
            processes, build websites, and create custom solutions.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                activeFilter === category
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600 shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Project Image */}
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-purple-600 text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Outcome & Metrics */}
                <div className="border-t border-gray-100 pt-4">
                  <div className="text-sm">
                    <div className="font-semibold text-gray-900 mb-1">
                      {project.outcome}
                    </div>
                    {project.metrics && (
                      <div className="text-gray-500">
                        {project.metrics}
                      </div>
                    )}
                  </div>
                </div>

                {/* Expandable Details */}
                <button
                  onClick={() => toggleExpanded(project.id)}
                  className="w-full flex items-center justify-between text-purple-600 hover:text-purple-700 font-medium text-sm transition-colors"
                >
                  <span>View case study details</span>
                  {expandedProject === project.id ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>

                {expandedProject === project.id && (
                  <div className="mt-4 pt-4 border-t border-gray-100 space-y-4">
                    {/* Contributions */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Key Contributions</h4>
                      <ul className="space-y-1">
                        {project.contributions.map((contribution, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start">
                            <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {contribution}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Demo Flow */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">How It Works</h4>
                      <ol className="space-y-1">
                        {project.demoFlow.map((step, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start">
                            <span className="w-5 h-5 bg-purple-100 text-purple-600 rounded-full text-xs flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 font-medium">
                              {index + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to start your project?
            </h3>
            <p className="text-gray-600 mb-6">
              Let's discuss how I can help you achieve similar results for your business.
            </p>
            <Button 
              variant="primary" 
              size="lg"
              href={personalConfig.contact.whatsappUrl}
              target="_blank"
            >
              Get Started Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}