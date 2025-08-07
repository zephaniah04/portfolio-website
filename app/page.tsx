'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Craft from '@/components/Craft';
import Bio from '@/components/Bio';
import Work from '@/components/Work';
import About from '@/components/About';
import BlogTeaser from '@/components/BlogTeaser';
import Footer from '@/components/Footer';

export default function Home() {
  useEffect(() => {
    // Smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="bg-black text-white">
      <Header />
      <main>
        <Hero />
        <Bio />
        <Craft />
        <Work />
        <About />
        <BlogTeaser />
      </main>
      <Footer />
    </div>
  );
}