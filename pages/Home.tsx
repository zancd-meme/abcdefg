import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Products from './Products';
import Cases from './Cases';
import Capabilities from './Capabilities';
import Services from './Services';
import About from './About';
import Business from './Business';

export default function Home({ darkMode, user }: { darkMode: boolean, user: string | null }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.replace('#', ''));
      const sectionIds = ['home', 'products', 'cases', 'capabilities', 'services', 'about', 'business'];
      
      if (sectionIds.includes(id)) {
        const element = document.getElementById(id);
        if (element) {
          setTimeout(() => {
            const y = element.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }, 100);
        }
      }
    }
  }, [location]);

  return (
    <>
      <div id="home">
        <Hero key={user || 'guest'} darkMode={darkMode} />
      </div>
      <div id="products">
        <Products />
      </div>
      <div id="cases">
        <Cases />
      </div>
      <div id="capabilities">
        <Capabilities />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="business">
        <Business />
      </div>
    </>
  );
}
