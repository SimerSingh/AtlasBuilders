import { motion } from 'framer-motion';
import { ArrowRight, Phone, Clock, ShieldCheck, Award, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, PROJECTS, TESTIMONIALS, STATS, PHONE_NUMBER } from '../constants';
import { cn } from '../lib/utils';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-charcoal">
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/luxury_landscaping_hero_1779192169742.png"
            alt="Luxury Estate"
            className="w-full h-full object-cover opacity-60 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-1.5 border border-brand-gold text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em] bg-transparent">
              Premium Craftsmanship
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-[0.95] tracking-tighter uppercase">
              Building <span className="text-brand-gold">Exceptional</span> <br className="hidden md:block" /> Spaces That Last
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              From luxury hardscaping to full architectural renovations, Atlas provides world-class construction for homeowners who demand precision and elegance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quote"
                className="w-full sm:w-auto px-12 py-5 bg-brand-gold text-white font-bold uppercase text-[12px] tracking-widest shadow-2xl hover:brightness-110 transition-all transform hover:-translate-y-1"
              >
                Get Free Quote
              </Link>
              <Link
                to="/projects"
                className="w-full sm:w-auto px-12 py-5 bg-transparent border border-white/30 text-white font-bold uppercase text-[12px] tracking-widest hover:bg-white hover:text-brand-charcoal transition-all"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] mb-4 font-bold">Discover More</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-brand-gold to-transparent"></div>
        </motion.div>
      </section>

      {/* Seasonal Promo Banner */}
      <div className="bg-white py-5 overflow-hidden relative border-y border-brand-border">
        <div className="flex whitespace-nowrap animate-marquee group">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center mx-12">
              <span className="text-brand-charcoal text-[10px] font-bold uppercase tracking-[0.4em]">
                Limited Availability: Summer 2026 Hardscaping Slots Filling Fast
              </span>
              <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mx-12"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Stats Section */}
      <section className="py-32 bg-[#F9F7F2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em]">Architectural Vision</span>
                <h2 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tighter uppercase">
                  Precision <br />
                  <span className="text-brand-gold">Meets Elegance</span>
                </h2>
              </div>
              <p className="text-lg text-brand-concrete leading-relaxed max-w-xl">
                At Atlas, we don't just build structures; we create environments. Whether it's a sprawling garden estate or a comprehensive home renovation, our approach is rooted in structural integrity and aesthetic perfection.
              </p>
              <div className="grid grid-cols-3 gap-12 py-8 border-t border-brand-border">
                {STATS.map((stat, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="text-3xl font-bold text-brand-charcoal tracking-tighter">{stat.value}</div>
                    <div className="text-[9px] uppercase tracking-widest text-[#999] font-bold leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden bg-brand-border"
            >
              <img
                src="/src/assets/images/modern_construction_workers_1779192190390.png"
                alt="Our Team"
                className="w-full h-full object-cover transition-transform duration-1000"
              />
              <div className="absolute bottom-0 right-0 bg-white p-10 max-w-xs shadow-2xl border-l-4 border-brand-gold">
                <div className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mb-3">Our Standards</div>
                <p className="text-sm italic font-serif text-brand-charcoal leading-relaxed mb-4">"Building something that lasts requires more than materials. It requires a relentless commitment to perfection."</p>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-brand-forest"></div>
                  <div>
                    <div className="text-[11px] font-bold uppercase">Master Craftsman</div>
                    <div className="text-[9px] text-[#999] uppercase tracking-widest">Atlas Crew</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-brand-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em]">Excellence in Action</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter shadow-sm">Bespoke <br /> <span className="text-brand-gold">Solutions</span></h2>
            </div>
            <p className="text-white/50 max-w-sm font-light leading-relaxed mb-2 text-sm italic">
              Crafting premium architectural landscapes and precision construction for those who demand excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-[#1B2B21] p-10 flex flex-col justify-between min-h-[400px] border border-white/5 overflow-hidden"
              >
                <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 transition-opacity">
                   <img src={service.image} alt="" className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110" />
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="text-brand-gold mb-8">
                    {/* Placeholder for icon if needed */}
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tighter mb-4">{service.title}</h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed">{service.description}</p>
                </div>
                <div className="relative z-10 pt-8">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold hover:text-white transition-colors"
                  >
                    Details <ArrowRight className="ml-2" size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em]">Our Portfolio</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Architectural <br /> <span className="text-brand-gold">Masterpieces</span></h2>
            </div>
            <Link
              to="/projects"
              className="px-10 py-4 border border-brand-charcoal text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-brand-charcoal hover:text-white transition-all shadow-xl"
            >
              View Full Portfolio
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1 transform">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={cn(
                  "relative group overflow-hidden cursor-pointer",
                  idx === 0 ? "md:col-span-2 md:row-span-1" : ""
                )}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-brand-charcoal/90 opacity-0 group-hover:opacity-100 transition-all flex flex-col justify-end p-10">
                  <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{project.category}</span>
                  <h3 className="text-2xl text-white font-bold uppercase tracking-tighter leading-none">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#F9F7F2] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-20">
            <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em]">Client Voices</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mt-4 italic">The Atlas <span className="text-brand-gold not-italic">Legacy</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 shadow-2xl">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-12 relative border-r last:border-0 border-brand-border"
              >
                <div className="flex mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-brand-gold fill-brand-gold mr-1" size={14} />
                  ))}
                </div>
                <p className="text-lg italic text-[#1A1A1A] mb-10 leading-relaxed font-serif">"{t.content}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-brand-forest rounded-full"></div>
                  <div>
                    <h4 className="font-bold text-brand-charcoal uppercase tracking-widest text-[11px]">{t.name}</h4>
                    <p className="text-[9px] text-[#999] font-bold mt-1 uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

       {/* FAQ Section */}
      <section className="py-24 bg-brand-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold italic mb-4">Frequently Asked Questions</h2>
            <p className="text-white/60">Answering your most common queries about our process and projects.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "How long does a typical landscaping project take?", a: "Project timelines vary widely based on scope, but a standard luxury backyard renovation typically takes 4–8 weeks from permits to completion." },
              { q: "Are you licensed and insured for major construction?", a: "Yes, we are fully licensed for general construction and carry comprehensive liability and workers' compensation insurance to protect your investment." },
              { q: "Do you offer financing options for larger projects?", a: "We partner with premium lending institutions to offer flexible financing solutions tailored to luxury home improvement and commercial development." },
            ].map((faq, idx) => (
              <details key={idx} className="group border-b border-white/10 pb-4">
                <summary className="flex justify-between items-center cursor-pointer list-none py-4 text-xl font-serif font-bold transition-colors hover:text-brand-gold">
                  {faq.q}
                  <span className="text-brand-gold group-open:rotate-180 transition-transform">+</span>
                </summary>
                <p className="text-white/60 font-light leading-relaxed pb-4 px-2">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 bg-brand-forest overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Ready to Start Your <br /> <span className="text-brand-gold">Legacy?</span></h2>
            <p className="text-xl text-white/70 mb-12 font-light">Join the ranks of elite property owners who trust Atlas for their most ambitious architectural projects.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/quote"
                className="w-full sm:w-auto px-12 py-6 bg-brand-gold text-brand-charcoal font-bold uppercase tracking-widest hover:bg-white transition-all shadow-2xl"
              >
                Request Free Quote Today
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
