import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import { PROJECTS } from '../constants';
import { cn } from '../lib/utils';
import { Maximize2, X } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];

  const filteredProjects = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <PageHeader
        title="Portfolio"
        subtitle="Explore our catalog of architectural masterpieces. From minimalist gardens to robust structural builds."
      />

      <section className="py-24 bg-brand-paper min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all",
                  filter === cat
                    ? "bg-brand-gold text-brand-charcoal shadow-lg"
                    : "bg-white text-brand-concrete hover:bg-brand-charcoal hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative bg-white overflow-hidden shadow-xl"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-brand-charcoal/80 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm flex flex-col items-center justify-center p-10 text-center">
                      <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.3em] mb-4">{project.category}</span>
                      <h3 className="text-3xl font-serif font-black text-white mb-6 leading-tight uppercase tracking-tighter">{project.title}</h3>
                      <p className="text-white/60 font-light text-sm mb-8 leading-relaxed">{project.description}</p>
                      <button
                        onClick={() => setSelectedImage(project.image)}
                        className="p-4 bg-brand-gold text-brand-charcoal rounded-full hover:bg-white transition-colors"
                      >
                        <Maximize2 size={24} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-charcoal/95 flex items-center justify-center p-4 md:p-20"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-10 right-10 text-white hover:text-brand-gold transition-colors"
            >
              <X size={40} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage}
              alt="Preview"
              className="max-w-full max-h-full object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ROI / CTA */}
      <section className="py-24 bg-brand-charcoal text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
           <h2 className="text-4xl font-serif font-bold italic mb-6 uppercase tracking-widest">See Your Project Here</h2>
           <p className="text-white/50 mb-10 font-light leading-relaxed">Join the ranks of property owners who have transformed their environment with Atlas. Every project is unique, every vision is honored.</p>
           <a
             href="/quote"
             className="px-12 py-6 bg-brand-gold text-brand-charcoal font-bold uppercase tracking-widest hover:bg-white transition-all shadow-xl"
           >
             Discuss Your Project
           </a>
        </div>
      </section>
    </div>
  );
};

export default Projects;
