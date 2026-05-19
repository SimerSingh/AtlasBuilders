import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Home, Layout, TreePine, Sun, Hammer, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import { SERVICES } from '../constants';
import { cn } from '../lib/utils';

const Services = () => {
  return (
    <div>
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive architectural solutions for high-end residential and commercial landscapes."
      />

      {/* Services List */}
      <section className="py-24 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-32">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={cn(
                  "flex flex-col lg:items-center gap-16 pb-20 border-b border-brand-charcoal/5 last:border-0",
                  idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                )}
              >
                <div className="flex-1 space-y-8">
                  <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">Category: {service.title}</span>
                  <h2 className="text-4xl md:text-6xl font-serif font-bold leading-[0.9] tracking-tighter">
                    {service.title.split(' ')[0]} <br />
                    <span className="text-brand-gold italic">{service.title.split(' ')[1]}</span>
                  </h2>
                  <p className="text-xl text-brand-concrete font-light leading-relaxed max-w-xl">
                    {service.description} We bring years of structural expertise to every square inch of your property, ensuring beauty that endures for generations.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Custom Design Consultation",
                      "Premium Material Sourcing",
                      "Full Project Management",
                      "Expert Installation",
                      "Post-Completion Warranty",
                      "Strategic Lighting Plans"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center space-x-3 text-brand-charcoal font-medium text-sm uppercase tracking-wide">
                        <CheckCircle2 className="text-brand-gold" size={18} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/quote"
                      className="inline-flex items-center space-x-4 bg-brand-charcoal text-white px-10 py-5 font-bold uppercase text-xs tracking-widest hover:bg-brand-gold hover:text-brand-charcoal transition-all"
                    >
                      <span>Inquire About {service.title}</span> <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative aspect-square md:aspect-video lg:aspect-square overflow-hidden group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 border-[20px] border-brand-paper group-hover:border-[10px] transition-all duration-500"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI & Sustainability */}
      <section className="py-24 bg-brand-charcoal text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-10 leading-tight">
                Investing in Your <br />
                <span className="text-brand-gold italic">Legacy & ROI</span>
              </h2>
              <p className="text-xl text-white/70 font-light leading-relaxed mb-12">
                A professionally designed landscape and high-end exterior construction can increase a property's value by up to 20%. At Atlas, we focus on designs that aren't just beautiful—they are strategic financial investments.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-brand-gold rounded-none">
                    <Building2 className="text-brand-charcoal" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold uppercase tracking-widest text-brand-gold mb-2">Sustainable Engineering</h4>
                    <p className="text-white/50 font-light">We use permeable materials and native planting strategies to reduce environmental impact and lower maintenance costs.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-brand-gold rounded-none">
                    <Home className="text-brand-charcoal" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold uppercase tracking-widest text-brand-gold mb-2">Architectural Continuity</h4>
                    <p className="text-white/50 font-light">Our projects respect the original architecture of the home, creating a seamless flow between interior luxury and exterior beauty.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                   <div className="bg-brand-forest p-8 border border-white/5">
                      <div className="text-4xl font-black text-brand-gold mb-2 font-serif">15%</div>
                      <div className="text-[10px] uppercase font-bold tracking-widest">Average Value Increase</div>
                   </div>
                   <div className="bg-brand-forest p-8 border border-white/5">
                      <div className="text-4xl font-black text-brand-gold mb-2 font-serif">40%</div>
                      <div className="text-[10px] uppercase font-bold tracking-widest">Water Conservation</div>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="bg-white/5 backdrop-blur-md p-8 border border-white/10">
                      <div className="text-4xl font-black text-white mb-2 font-serif">25yr</div>
                      <div className="text-[10px] uppercase font-bold tracking-widest">Structural Warranty</div>
                   </div>
                   <div className="bg-brand-gold p-8 border border-white/5">
                      <div className="text-4xl font-black text-brand-charcoal mb-2 font-serif">#1</div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-brand-charcoal">Industry Rated</div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase tracking-tighter">The Atlas <span className="text-brand-gold italic">Method</span></h2>
            <p className="text-brand-concrete mt-4 max-w-xl mx-auto font-light leading-relaxed">Our systematic approach ensures that every project is delivered on time, within budget, and to the highest architectural standards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: "01", title: "Consultation", desc: "Digital site analysis and aesthetic brainstorming." },
              { step: "02", title: "Design", desc: "3D architectural rendering and material selection." },
              { step: "03", title: "Construction", desc: "Precision engineering and onsite management." },
              { step: "04", title: "Maintenance", desc: "Long-term care and structural integrity checks." },
            ].map((p, i) => (
              <div key={i} className="p-10 bg-white shadow-sm border border-brand-charcoal/5 group hover:bg-brand-charcoal transition-all duration-500">
                <span className="text-4xl font-serif font-bold text-brand-gold mb-8 block group-hover:text-white transition-colors">{p.step}</span>
                <h4 className="text-xl font-bold uppercase tracking-widest mb-4 group-hover:text-brand-gold transition-colors">{p.title}</h4>
                <p className="text-brand-concrete text-sm leading-relaxed font-light group-hover:text-white/60 transition-colors">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Final CTA */}
       <section className="py-24 bg-brand-charcoal text-white text-center">
         <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-4xl font-serif font-bold mb-8 italic">Ready for an Upgrade?</h2>
            <Link
              to="/quote"
              className="px-12 py-6 bg-brand-gold text-brand-charcoal font-bold uppercase tracking-widest hover:bg-white transition-all shadow-xl inline-block"
            >
              Get Your Custom Quote
            </Link>
         </div>
       </section>
    </div>
  );
};

export default Services;
