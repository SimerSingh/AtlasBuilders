import { motion } from 'framer-motion';
import { Briefcase, Heart, SmilePlus, Zap, Rocket, Hammer, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { Link } from 'react-router-dom';

const Careers = () => {
  return (
    <div>
      <PageHeader
        title="Careers"
        subtitle="Join the elite crew shaping the future of luxury environments. We hire for character, train for skill."
      />

      {/* Culture Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-8">
               <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">Culture & Excellence</span>
               <h2 className="text-4xl md:text-6xl font-serif font-black uppercase tracking-tighter leading-tight">
                 Build Your <span className="text-brand-gold">Titan Legacy</span>
               </h2>
               <p className="text-xl text-brand-concrete font-light leading-relaxed">
                 We don't just 'hire workers'. We recruit craftsmen and women who aim for architectural perfection. Atlas is a place where high-standards are the baseline, and structural curiosity is rewarded.
               </p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <div className="flex items-start space-x-4">
                    <Zap className="text-brand-gold shrink-0" size={24} />
                    <p className="font-bold text-sm uppercase tracking-widest">Rapid Career Growth</p>
                  </div>
                  <div className="flex items-start space-x-4">
                    <ShieldCheck className="text-brand-gold shrink-0" size={24} />
                    <p className="font-bold text-sm uppercase tracking-widest">Safe & Insured Work</p>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Rocket className="text-brand-gold shrink-0" size={24} />
                    <p className="font-bold text-sm uppercase tracking-widest">Premium Tools & Tech</p>
                  </div>
                  <div className="flex items-start space-x-4">
                    <SmilePlus className="text-brand-gold shrink-0" size={24} />
                    <p className="font-bold text-sm uppercase tracking-widest">A-Player Environment</p>
                  </div>
               </div>
            </div>

            <div className="relative aspect-video lg:aspect-square overflow-hidden bg-brand-charcoal grayscale group hover:grayscale-0 transition-all duration-1000">
               <img
                 src="https://picsum.photos/seed/crew/800/800"
                 alt="Our Crew"
                 className="w-full h-full object-cover opacity-80"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-brand-gold/10 group-hover:bg-transparent transition-all"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-brand-paper shadow-inner">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-20">
               <h2 className="text-4xl md:text-5xl font-serif font-bold uppercase tracking-widest">Open Positions</h2>
               <p className="text-brand-concrete mt-4 font-light">Join us in these current roles as we expand across the tri-state area.</p>
            </div>

            <div className="space-y-4">
               {[
                 { title: "Senior Landscape Architect", dept: "Design", type: "Full-time", loc: "New York, NY" },
                 { title: "Master Stone Mason", dept: "Construction", type: "Full-time", loc: "Greenwich, CT" },
                 { title: "Civil Project Manager", dept: "Engineering", type: "Full-time", loc: "Hamptons, NY" },
                 { title: "Horticulture lead", dept: "Landscaping", type: "Full-time", loc: "Stamford, CT" },
               ].map((job, i) => (
                 <div key={i} className="group bg-white p-8 border border-brand-charcoal/5 hover:border-brand-gold flex flex-col md:flex-row justify-between items-center transition-all cursor-pointer">
                    <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-12 mb-6 md:mb-0 text-center md:text-left">
                       <div>
                          <h4 className="text-2xl font-serif font-bold text-brand-charcoal group-hover:text-brand-gold transition-colors">{job.title}</h4>
                          <div className="flex items-center space-x-4 mt-2 justify-center md:justify-start">
                             <span className="text-[10px] uppercase font-bold tracking-widest bg-brand-paper px-3 py-1 rounded-none text-brand-concrete">{job.dept}</span>
                             <span className="text-[10px] uppercase font-bold tracking-widest bg-brand-gold/10 px-3 py-1 rounded-none text-brand-gold">{job.type}</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
                       <span className="text-xs uppercase font-bold tracking-widest text-brand-concrete">{job.loc}</span>
                       <button className="px-8 py-3 bg-brand-charcoal text-white font-bold uppercase text-xs tracking-widest group-hover:bg-brand-gold group-hover:text-brand-charcoal transition-all">
                          Apply Now
                       </button>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-brand-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 bg-white/5 border border-white/5">
             {[
               { title: "Premium Health", icon: <Heart size={32} className="text-brand-gold" />, desc: "Top-tier dental, vision, and health coverage for you and your family." },
               { title: "Equipment Budget", icon: <Hammer size={32} className="text-brand-gold" />, desc: "We provide the best tools in the world. Period. No compromises on gear." },
               { title: "Growth Pathway", icon: <Briefcase size={32} className="text-brand-gold" />, desc: "Clear promotion cycles based on skill mastery and project leadership." },
             ].map((b, i) => (
               <div key={i} className="p-16 bg-brand-charcoal">
                  <div className="mb-8">{b.icon}</div>
                  <h4 className="text-2xl font-serif font-bold mb-4 italic uppercase">{b.title}</h4>
                  <p className="text-white/50 font-light leading-relaxed">{b.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center border-t border-brand-charcoal/5">
         <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-4xl font-serif font-bold italic mb-6">Don't See a Role?</h2>
            <p className="text-brand-concrete mb-10 font-light leading-relaxed">We are always scouting for top 1% talent. If you have the character and the skill, we want to hear from you anyway.</p>
            <a
              href="mailto:careers@atlasbuilding.com"
              className="px-12 py-6 bg-brand-gold text-brand-charcoal font-bold uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-all shadow-xl inline-block"
            >
              Email Your Portfolio
            </a>
         </div>
      </section>
    </div>
  );
};

export default Careers;
