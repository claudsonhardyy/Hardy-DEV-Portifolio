export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: 'Automation' | 'Web' | 'Custom';
  image: string;
  techStack: string[];
  outcome: string;
  metrics?: string;
  contributions: string[];
  demoFlow: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  company: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}