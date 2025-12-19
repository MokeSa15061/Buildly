import React from 'react';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Alpine Minimalist",
      location: "Sarajevo, Old Town",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      category: "Full Home"
    },
    {
      title: "Marble Sanctuary",
      location: "Ilidža Residence",
      image: "https://images.unsplash.com/photo-1584622050111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Bathroom"
    },
    {
      title: "Chef's Haven",
      location: "Marijin Dvor",
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Kitchen"
    },
    {
      title: "Urban Loft",
      location: "Center",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Living"
    },
    {
      title: "Glass Extension",
      location: "Poljine Hills",
      image: "https://images.unsplash.com/photo-1600596542815-2a43822c5163?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Architecture"
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
           <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter text-slate-900 mb-6">
            Selected Works.
          </h1>
          <p className="text-xl text-slate-500">
            A curation of spaces transformed by code and craftsmanship.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className={`group relative overflow-hidden rounded-3xl ${i === 0 ? 'md:col-span-2 aspect-[2/1]' : 'aspect-square'}`}
                >
                    <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                        <span className="text-xs font-medium text-white/80 uppercase tracking-wider mb-2">{project.category}</span>
                        <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                        <p className="text-white/80 text-sm">{project.location}</p>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;