import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { personalConfig } from './config/personal';

function App() {
  useEffect(() => {
    // Update document title and meta tags
    document.title = personalConfig.seo.title;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', personalConfig.seo.description);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = personalConfig.seo.description;
      document.head.appendChild(meta);
    }

    // Add Open Graph meta tags
    const addMetaTag = (property: string, content: string) => {
      const existingTag = document.querySelector(`meta[property="${property}"]`);
      if (!existingTag) {
        const meta = document.createElement('meta');
        meta.setAttribute('property', property);
        meta.content = content;
        document.head.appendChild(meta);
      }
    };

    addMetaTag('og:title', personalConfig.seo.title);
    addMetaTag('og:description', personalConfig.seo.description);
    addMetaTag('og:type', 'website');
    addMetaTag('og:url', window.location.href);
    
    // Add structured data
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      'name': personalConfig.brand.owner,
      'jobTitle': 'Full Stack Developer',
      'description': personalConfig.brand.description,
      'url': window.location.href,
      'sameAs': [
        personalConfig.contact.whatsappUrl,
        `mailto:${personalConfig.contact.email}`
      ],
      'offers': [
        {
          '@type': 'Service',
          'name': 'WhatsApp Automation',
          'description': 'Intelligent chatbots for customer support and business automation'
        },
        {
          '@type': 'Service', 
          'name': 'Web Development',
          'description': 'Responsive, SEO-ready, lightning-fast websites'
        },
        {
          '@type': 'Service',
          'name': 'Custom Digital Solutions',
          'description': 'APIs, dashboards, and custom integrations'
        }
      ]
    };

    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Experience />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;