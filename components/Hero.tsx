'use client';

import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const spans = titleRef.current?.querySelectorAll('span');
    if (spans) {
      spans.forEach((span, index) => {
        setTimeout(() => {
          span.style.opacity = '1';
          span.style.transform = 'translateY(0)';
        }, 100 * (index + 1));
      });
    }
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-8 relative overflow-hidden">
      <ParticleCanvas />
      <div className="relative z-10 flex flex-col items-center">
        <h1 
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
        >
          <span className="inline-block opacity-0 translate-y-8 transition-all duration-700 ease-out">Jack</span>{' '}
          <span className="inline-block opacity-0 translate-y-8 transition-all duration-700 ease-out">of</span>{' '}
          <span className="inline-block opacity-0 translate-y-8 transition-all duration-700 ease-out">all</span>{' '}
          <span className="inline-block opacity-0 translate-y-8 transition-all duration-700 ease-out">trades,</span>
          <br />
          <span className="inline-block opacity-0 translate-y-8 transition-all duration-700 ease-out">master</span>{' '}
          <span className="inline-block opacity-0 translate-y-8 transition-all duration-700 ease-out">of</span>{' '}
          <span className="inline-block opacity-0 translate-y-8 transition-all duration-700 ease-out">none.</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl leading-relaxed">
          A creative developer and photographer, building things and capturing moments.
        </p>
      </div>
      <a 
        href="#craft" 
        className="absolute bottom-8 text-2xl animate-bounce hover:text-gray-300 transition-colors"
      >
        <ChevronDown />
      </a>
    </section>
  );
}