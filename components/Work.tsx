'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: "E-commerce Redesign",
    image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
    tags: ["Figma", "React", "UX"]
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    image: "https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=600",
    tags: ["UI Design", "Data Viz"]
  },
  {
    id: 3,
    title: "Mobile App Concept",
    image: "https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=600",
    tags: ["Prototyping", "Mobile"]
  }
];

const photoGallery = [
  "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=500",
  "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&w=500",
  "https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&w=500",
  "https://images.pexels.com/photos/167300/pexels-photo-167300.jpeg?auto=compress&cs=tinysrgb&w=500",
  "https://images.pexels.com/photos/1271620/pexels-photo-1271620.jpeg?auto=compress&cs=tinysrgb&w=500"
];

export default function Work() {
  const [isVisible, setIsVisible] = useState({ uiux: false, photo: false });
  const uiuxRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === 'work-uiux') {
              setIsVisible(prev => ({ ...prev, uiux: true }));
            } else if (id === 'work-photo') {
              setIsVisible(prev => ({ ...prev, photo: true }));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px', threshold: 0.15 }
    );

    if (uiuxRef.current) observer.observe(uiuxRef.current);
    if (photoRef.current) observer.observe(photoRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="work">
      <div 
        id="work-uiux"
        ref={uiuxRef}
        className={`py-24 transition-all duration-1000 ${
          isVisible.uiux ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-12">Case Studies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <a 
                key={project.id}
                href="#" 
                className="bg-zinc-900 rounded-2xl overflow-hidden group hover:transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-4">{project.title}</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="bg-zinc-800 text-gray-300 px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div 
        id="work-photo"
        ref={photoRef}
        className={`py-24 transition-all duration-1000 ${
          isVisible.photo ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-12">Through The Lens</h2>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {photoGallery.map((photo, index) => (
              <div key={index} className="break-inside-avoid">
                <Image
                  src={photo}
                  alt={`Photography example ${index + 1}`}
                  width={500}
                  height={300}
                  className="w-full rounded-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
          <div className="mt-12">
            <a 
              href="#"
              className="inline-block bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
            >
              View More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}