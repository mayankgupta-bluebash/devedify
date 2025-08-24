'use client';

import { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CoursesPreview from '../components/CoursesPreview';
import Instructors from '../components/Instructors';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "DevEdify",
    "description": "DevEdify helps college students gain industry-ready skills with live, interactive courses in web development, devops, design, django, and more.",
    "url": "https://devedify.com",
    "logo": "https://devedify.com/logo.png",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-XXXXXXXXXX",
      "contactType": "Customer Service"
    },
    "sameAs": [
      "https://twitter.com/devedify",
      "https://linkedin.com/company/devedify",
      "https://instagram.com/devedify"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "DevEdify Courses",
      "itemListElement": [
        {
          "@type": "Course",
          "name": "Web Development",
          "description": "Master HTML, CSS, JavaScript, React, and Next.js. Build responsive, modern web applications from scratch.",
          "provider": {
            "@type": "Organization",
            "name": "DevEdify"
          }
        },
        {
          "@type": "Course", 
          "name": "DevOps & Cloud",
          "description": "Learn Git, Docker, CI/CD pipelines, and cloud deployment. Get hands-on with industry-standard tools.",
          "provider": {
            "@type": "Organization",
            "name": "DevEdify"
          }
        },
        {
          "@type": "Course",
          "name": "UI/UX Design", 
          "description": "Master design principles, Figma, user research, and create stunning user interfaces that convert.",
          "provider": {
            "@type": "Organization",
            "name": "DevEdify"
          }
        },
        {
          "@type": "Course",
          "name": "Django & Backend",
          "description": "Build robust web applications with Django. Learn APIs, databases, authentication, and deployment.",
          "provider": {
            "@type": "Organization", 
            "name": "DevEdify"
          }
        }
      ]
    }
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <Header />
      <main>
        <Hero />
        <Features />
        <CoursesPreview />
        <Instructors />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
