import React from 'react';
import { MapPin, Calendar, Briefcase } from 'lucide-react';
import { experienceData } from '../data/experienceData';

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Professional <span className="text-primary-600">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A journey through technology, automation, and development across various industries and projects.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200" aria-hidden="true"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {experienceData.map((experience, index) => (
              <article 
                key={experience.id}
                className="relative flex items-start space-x-6"
                role="article"
                aria-labelledby={`experience-${experience.id}-title`}
              >
                {/* Timeline Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 bg-white border-4 border-primary-600 rounded-full flex items-center justify-center shadow-lg">
                    {experience.logo ? (
                      <img
                        src={experience.logo}
                        alt={`${experience.company} logo`}
                        className="w-8 h-8 object-contain"
                        loading="lazy"
                        onError={(e) => {
                          // Fallback to initials if logo fails to load
                          const target = e.target as HTMLImageElement;
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = `<span class="text-primary-600 font-bold text-sm">${experience.companyInitials}</span>`;
                          }
                        }}
                      />
                    ) : (
                      <span className="text-primary-600 font-bold text-sm">
                        {experience.companyInitials}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Card */}
                <div className="flex-1 bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 
                      id={`experience-${experience.id}-title`}
                      className="text-xl font-bold text-gray-900 mb-1"
                    >
                      {experience.role}
                    </h3>
                    <div className="text-lg font-semibold text-primary-600 mb-2">
                      {experience.company}
                    </div>
                    
                    {/* Meta Information */}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {experience.startDate} – {experience.endDate}
                          {experience.duration && (
                            <span className="ml-1">({experience.duration})</span>
                          )}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        <span>{experience.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                        <span>{experience.type}</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {experience.summary}
                  </p>

                  {/* Responsibilities */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-1" role="list">
                      {experience.responsibilities.map((responsibility, respIndex) => (
                        <li key={respIndex} className="text-sm text-gray-600 flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 mr-2 flex-shrink-0" aria-hidden="true"></span>
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                      Technologies & Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.skills.slice(0, 7).map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-md font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}