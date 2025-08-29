export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: 'Full-time' | 'Internship' | 'Contract';
  location: string;
  startDate: string;
  endDate: string | 'Present';
  duration?: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  logo?: string;
  companyInitials: string;
}

export const experienceData: ExperienceItem[] = [
  {
    id: '1',
    company: 'Centro Universitário IESB',
    role: 'Academic Assistant',
    type: 'Full-time',
    location: 'Brasília, DF, Brazil',
    startDate: 'Jan 2024',
    endDate: 'Present',
    duration: '1+ years',
    summary: '3D printing operations, 3D modeling, circuit development, and data reporting for integrated systems projects.',
    responsibilities: [
      'Manage and maintain 3D printers with embedded systems programming',
      'Create 3D models using SketchUp, Cura, and CATIA',
      'Design and develop electronic circuits for integrated projects',
      'Perform data analysis and create comprehensive reports',
      'Configure systems with embedded programming solutions'
    ],
    skills: ['Project Management', 'C++', 'JavaScript', 'SketchUp', 'CATIA', 'Data Analysis', 'Circuit Design'],
    companyInitials: 'IESB'
  },
  {
    id: '2',
    company: 'LucroTech',
    role: 'Python Developer',
    type: 'Internship',
    location: 'Brasília, DF, Brazil',
    startDate: 'Nov 2024',
    endDate: 'Jan 2025',
    duration: '3 months',
    summary: 'Systems development and data processing with Python to optimize processes and deliver insights.',
    responsibilities: [
      'Build backend features and data processing pipelines',
      'Transform and analyze large datasets using Pandas',
      'Provide data insights for decision-making and process optimization',
      'Develop automated solutions for business process improvement'
    ],
    skills: ['Python', 'Pandas', 'Data Analysis', 'Backend Development', 'Process Optimization'],
    companyInitials: 'L.Tech'
  },
  {
    id: '3',
    company: 'Centro Universitário IESB',
    role: 'IT technician',
    type: 'Full-time',
    location: 'Brasília, DF, Brazil',
    startDate: 'Aug 2023',
    endDate: 'Jan 2024',
    duration: '6 months',
    summary: 'Comprehensive IT support including system configuration, hardware maintenance, and technical troubleshooting.',
    responsibilities: [
      'Provide user support and technical troubleshooting',
      'Install and configure operating systems and software',
      'Set up and maintain hardware including computers and peripherals',
      'Perform preventive maintenance on systems and software',
      'Diagnose and resolve complex technical issues'
    ],
    skills: ['System Administration', 'Hardware Configuration', 'Troubleshooting', 'Remote Support', 'IT Infrastructure'],
    companyInitials: 'IESB'
  },
  {
    id: '4',
    company: 'Centro Universitário IESB',
    role: 'Academic Assistant',
    type: 'Internship',
    location: 'Brasília, DF, Brazil',
    startDate: 'Feb 2023',
    endDate: 'Aug 2023',
    duration: '7 months',
    summary: '3D printing operations, modeling, and automation-focused programming for laboratory projects.',
    responsibilities: [
      'Operate and maintain 3D printing equipment',
      'Create detailed 3D models using professional software',
      'Develop electronic circuits for automation projects',
      'Implement automation solutions through programming'
    ],
    skills: ['3D Printing', '3D Modeling', 'Electronics', 'Automation', 'SketchUp'],
    companyInitials: 'IESB'
  },
  {
    id: '5',
    company: 'Centro Universitário IESB',
    role: 'Support Intern',
    type: 'Internship',
    location: 'Brasília, DF, Brazil',
    startDate: 'Jul 2022',
    endDate: 'Feb 2023',
    duration: '8 months',
    summary: 'Hardware and software maintenance, system updates, and customer support services.',
    responsibilities: [
      'Maintain desktop computers and peripheral devices',
      'Perform system cleaning and software updates',
      'Install and configure software and hardware components',
      'Provide technical support to end users'
    ],
    skills: ['Hardware Maintenance', 'Software Installation', 'System Updates', 'Customer Support'],
    companyInitials: 'IESB'
  }
];