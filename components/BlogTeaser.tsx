'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';

const blogPosts = [
  {
    date: "JULY 26, 2025",
    title: "My Top 5 Principles for Clean UI Design",
    excerpt: "A brief 1-2 sentence preview of the blog post, talking about simplicity and user focus..."
  },
  {
    date: "JULY 20, 2025",
    title: "Why Manual Mode is a Game Changer in Photography",
    excerpt: "Exploring how taking control of your camera settings unleashes creative potential..."
  }
];

export default function BlogTeaser() {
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
      id="blog-teaser"
      ref={sectionRef}
      className={`py-24 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-6xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-12">Latest Thoughts</h2>
        <div className="grid md:grid-cols-2 gap-8 text-left mb-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="border-t border-gray-700 pt-6">
              <p className="text-gray-400 text-sm font-medium tracking-wider mb-2">
                {post.date}
              </p>
              <h3 className="text-2xl font-bold mb-3 text-white">
                {post.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          ))}
        </div>
        <Link 
          href="/blog"
          className="inline-block bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
        >
          View All Posts
        </Link>
      </div>
    </section>
  );
}