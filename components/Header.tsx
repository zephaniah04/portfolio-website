'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-lg' 
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-8 py-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white hover:text-gray-300 transition-colors">
          Zephaniah Raika
        </Link>
        <ul className="hidden md:flex gap-8">
          <li>
            <a href="/#work" className="font-medium text-white hover:text-gray-400 transition-colors">
              Work
            </a>
          </li>
          <li>
            <a href="/#about" className="font-medium text-white hover:text-gray-400 transition-colors">
              About
            </a>
          </li>
          <li>
            <Link href="/blog" className="font-medium text-white hover:text-gray-400 transition-colors">
              Blog
            </Link>
          </li>
          <li>
            <a href="/#contact" className="font-medium text-white hover:text-gray-400 transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}