import React, { useEffect } from 'react';
import { PageType } from '../types';

interface SeoHeadProps {
  page: PageType;
}

export const SeoHead: React.FC<SeoHeadProps> = ({ page }) => {
  const isTeen = page === 'teen';

  const seoData = isTeen
    ? {
        title: 'Teen Freelancing Platform | Earn Money Online | Funngro',
        description:
          'Join Funngro and discover real freelance projects for teenagers. Earn money online, gain practical experience, and build your future career with trusted companies.',
        keywords:
          'teen jobs, teen freelance, student freelancing, earn money online, internships, remote work, website projects, graphic design, AI jobs, Funngro',
        canonical: 'https://www.funngro.com/teen',
        ogTitle: 'Earn Real Money with Your Skills — Funngro Teen Freelancing',
        ogDescription:
          'Connect with 3,500+ verified companies. Build your portfolio, work on real projects, and earn money while studying.',
        schemaJson: {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Funngro Teen Platform',
          url: 'https://www.funngro.com/teen',
          description:
            'Funngro connects talented teenagers with real companies to earn money, gain practical skills, and build early career experience.',
          publisher: {
            '@type': 'Organization',
            name: 'Funngro India',
            logo: 'https://www.funngro.com/assets/logo.png',
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Teen Gigs & Projects',
            itemListElement: [
              { '@type': 'Offer', name: 'Website Design Projects' },
              { '@type': 'Offer', name: 'Graphic Design Projects' },
              { '@type': 'Offer', name: 'Social Media Management' },
              { '@type': 'Offer', name: 'AI Content & Prompting' },
              { '@type': 'Offer', name: 'App Beta Testing' },
              { '@type': 'Offer', name: 'Video Editing Reels' },
            ],
          },
        },
      }
    : {
        title: 'About Funngro | Connecting Students with Real Companies',
        description:
          "Learn about Funngro's mission to empower teenagers through real company projects, skill development, and career opportunities.",
        keywords:
          'Funngro, student jobs, teen platform, career growth, Indian startups, freelancing, internships, education, skills, students',
        canonical: 'https://www.funngro.com/about',
        ogTitle: 'About Funngro — Empowering 350,000+ Teen Talents Across India',
        ogDescription:
          'Discover how Funngro bridges academia and industry by enabling teenagers to gain real work experience before college.',
        schemaJson: {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Funngro',
          url: 'https://www.funngro.com',
          logo: 'https://www.funngro.com/assets/logo.png',
          sameAs: [
            'https://twitter.com/funngro',
            'https://www.instagram.com/funngro',
            'https://www.linkedin.com/company/funngro',
          ],
          numberOfEmployees: {
            '@type': 'QuantitativeValue',
            value: '350000+',
            description: 'Teen Talent Pool',
          },
          knowsAbout: [
            'Teen Career Development',
            'Student Freelancing',
            'Early Skill Acquisition',
            'Gen-Z Workforce Solutions',
          ],
        },
      };

  useEffect(() => {
    // Update document title
    document.title = seoData.title;

    // Helper to set or update meta tags
    const setMeta = (attr: string, key: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to set canonical
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', seoData.canonical);

    // Set standard meta tags
    setMeta('name', 'description', seoData.description);
    setMeta('name', 'keywords', seoData.keywords);

    // OpenGraph
    setMeta('property', 'og:title', seoData.ogTitle);
    setMeta('property', 'og:description', seoData.ogDescription);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', seoData.canonical);
    setMeta('property', 'og:image', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80');

    // Twitter
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', seoData.ogTitle);
    setMeta('name', 'twitter:description', seoData.ogDescription);
    setMeta('name', 'twitter:image', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80');

    // Schema JSON-LD Script Tag
    let scriptTag = document.getElementById('funngro-schema-jsonld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'funngro-schema-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(seoData.schemaJson, null, 2);
  }, [page, seoData]);

  return null;
};
