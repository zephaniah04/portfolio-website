'use client';

import { useRef, useEffect, useState } from 'react';
import { Code, Camera } from 'lucide-react';

export default function Craft() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px', threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="craft"
      ref={sectionRef}
      className={`py-24 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-6xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-12">My Craft</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-zinc-900 p-12 rounded-3xl text-left">
            <Code className="text-4xl mb-4 text-white" />
            <h3 className="text-3xl font-bold mb-4">UI/UX Development</h3>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Crafting intuitive, beautiful, and human-centered digital experiences from concept to code.
            </p>
            <a 
              href="#work-uiux" 
              className="inline-block bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
            >
              View Projects
            </a>
          </div>
          <div className="bg-zinc-900 p-12 rounded-3xl text-left">
            <Camera className="text-4xl mb-4 text-white" />
            <h3 className="text-3xl font-bold mb-4">Photography</h3>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Telling stories and finding unique perspectives through the lens.
            </p>
            <a 
              href="#work-photo" 
              className="inline-block bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
            >
              Explore Gallery
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}