'use client';

import { useRef, useEffect, useState } from 'react';
import { Terminal, TrendingUp, Music, Film } from 'lucide-react';

const interests = [
  { icon: Terminal, title: "Creative Coding" },
  { icon: TrendingUp, title: "Markets & Crypto" },
  { icon: Music, title: "Music" },
  { icon: Film, title: "Media Editing" }
];

export default function About() {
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
      id="about"
      ref={sectionRef}
      className={`py-24 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-6xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-12">Explorations & Interests</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, index) => (
            <a 
              key={index}
              href="#" 
              className="bg-gradient-to-br from-zinc-900 to-zinc-800 p-10 rounded-3xl text-center group relative overflow-hidden transform transition-all duration-500 hover:-translate-y-3 hover:scale-105 hover:shadow-2xl hover:shadow-zinc-900/50 border border-zinc-800 hover:border-zinc-600"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-700/20 to-zinc-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <interest.icon className="text-5xl mb-4 text-white mx-auto transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:text-zinc-100" />
                <h4 className="text-xl font-bold transition-all duration-300 group-hover:text-zinc-100">{interest.title}</h4>
              </div>
              
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-br from-zinc-600/50 to-zinc-700/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" style={{ backgroundClip: 'padding-box' }} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}