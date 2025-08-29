import { PortfolioItem } from '../types';

export const portfolioData: PortfolioItem[] = [
  {
    id: '1',
    title: 'WhatsApp Automation with AI for E-commerce',
    description: 'I created an automation that integrates an online store, AI, and WhatsApp to confirm orders, correct data, and answer questions in minutes. The workflows were modeled in n8n with clear business rules and complete database records for auditing. The result: faster confirmations, less manual intervention, and a better customer experience.',
    category: 'Automation',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['n8n', 'Node.js', 'TypeScript', 'WhatsApp API', 'Postgres', 'Supabase', 'AI/NLP'],
    outcome: 'Faster confirmations, fewer manual interventions',
    metrics: 'Improved customer experience by 85%',
    contributions: [
      'Built n8n workflows for automated order processing',
      'Integrated WhatsApp API with e-commerce system',
      'Implemented AI logic for intent recognition',
      'Created database persistence layer',
      'Developed multilingual conversation flows'
    ],
    demoFlow: [
      'Customer places an order → webhook triggers',
      'WhatsApp message sent with initial greeting',
      'AI identifies intent: confirm, correct, or update order',
      'Updates stored and synced with e-commerce system',
      'Conversation logged and closed with confirmation'
    ]
  },
  {
    id: '2',
    title: 'Woofy – Social Network for Pets',
    description: 'I built a web MVP to demonstrate my full-stack platform, with authentication, dashboards, and reusable components. It provides a solid foundation for evolving with payments, notifications, and future automation.',
    category: 'Web',
    image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'JWT Auth'],
    outcome: 'Engaged community + monetization via service bookings',
    metrics: 'Good reviews and incentives from major developers',
    contributions: [
      'Designed and built full-stack social platform',
      'Created pet profile management system',
      'Developed service marketplace with booking system',
      'Implemented real-time messaging between users',
      'Built content feed with engagement features'
    ],
    demoFlow: [
      'User creates a pet profile with photos and details',
      'Publishes content visible on community feed',
      'Opens services tab, filters by location and type',
      'Schedules a service with preferred provider',
      'Confirms booking via integrated chat system'
    ]
  },
  {
    id: '3',
    title: 'Smart Lab Door Automation',
    description: 'I implemented a complete reservation and access control system combining hardware and software. Access is granted only at the scheduled time; sensors turn resources on and off, and everything is recorded. Already operational, with version 2 under development (security, telemetry, and predictive maintenance).',
    category: 'Custom',
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['Arduino', 'IoT Sensors', 'Node.js', 'React', 'PostgreSQL', 'MCU Firmware'],
    outcome: 'Lower energy costs, secure access, better resource management',
    metrics: '60% reduction in energy consumption',
    contributions: [
      'Built firmware for sensors and electronic locks',
      'Developed backend APIs for reservation system',
      'Created web dashboard for lab management',
      'Implemented energy-saving automations',
      'Designed secure access control protocols'
    ],
    demoFlow: [
      'User books lab slot in web dashboard',
      'Access is granted only at scheduled time',
      'Sensors detect presence → lights/equipment powered on',
      'Real-time monitoring of lab usage and resources',
      'At end of slot, access disabled + resources turned off'
    ]
  }
];