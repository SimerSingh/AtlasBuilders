import { motion } from 'framer-motion';
import { Target, Users, Heart, Award, Shield, User, Landmark } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';

const About = () => {
  return (
    <div>
      <PageHeader
        title="Our Story"
        subtitle="Crafting excellence since 2009. We believe that architecture should be as enduring as the land it stands upon."
      />

      {/* Philosophy Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-8">
              <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">A Legacy of Precision</span>
              <h2 className="text-4xl md:text-6xl font-serif font-black leading-tight uppercase tracking-tighter">
                The <span className="text-brand-gold">Titan</span> of <br /> Luxury Living
              </h2>
              <p className="text-xl text-brand-concrete font-light leading-relaxed">
                Founded by Julian Atlas in 2009, our firm began with a single mission: to bridge the gap between high-end architectural design and hands-on structural construction. We saw too many luxury projects compromised by poor communication between designers and builders.
              </p>
              <p className="text-lg text-brand-concrete font-light leading-relaxed">
                Today, Atlas Building & Landscaping is a full-service firm that manages the entire lifecycle of a project—from the first soil test to the final stone placement. Our team of 45+ experts includes architects, horticulturalists, engineers, and master masons.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                   <h4 className="text-2xl font-serif font-bold text-brand-charcoal mb-2">Julian Atlas</h4>
                   <p className="text-xs uppercase font-bold tracking-widest text-brand-gold">Founder & Master Architect</p>
                </div>
                <div>
                   <h4 className="text-2xl font-serif font-bold text-brand-charcoal mb-2">15+ Years</h4>
                   <p className="text-xs uppercase font-bold tracking-widest text-brand-gold">Industry Leadership</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] bg-brand-charcoal overflow-hidden transform lg:translate-x-12 translate-y-12">
                <img
                  src="https://picsum.photos/seed/founder/800/1000"
                  alt="Founder"
                  className="w-full h-full object-cover grayscale opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 border-[20px] border-brand-paper -z-10 group-hover:border-brand-gold"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-brand-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
             <h2 className="text-4xl md:text-6xl font-serif font-bold">Our Core Pillars</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 bg-white/5 border border-white/5">
            {[
              { title: "Precision", icon: <Target className="text-brand-gold" size={32} />, desc: "We measure twice and build once. Our structural tolerances are the tightest in the industry." },
              { title: "Integrity", icon: <Shield className="text-brand-gold" size={32} />, desc: "Transparency in pricing, timelines, and material sourcing is our non-negotiable standard." },
              { title: "Innovation", icon: <Landmark className="text-brand-gold" size={32} />, desc: "We utilize modern smart-irrigation and sustainable building tech in every project." },
              { title: "Collaboration", icon: <Users className="text-brand-gold" size={32} />, desc: "We work alongside homeowners and developers as partners, ensuring the vision is realized." },
              { title: "Safety First", icon: <Award className="text-brand-gold" size={32} />, desc: "Our safety record is impeccable, with active OHS compliance on every single job site." },
              { title: "Craftsmanship", icon: <Heart className="text-brand-gold" size={32} />, desc: "We don't just 'finish' jobs; we curate experiences that get better with age." },
            ].map((v, i) => (
              <div key={i} className="p-16 bg-brand-charcoal hover:bg-brand-forest transition-colors group">
                <div className="mb-8">{v.icon}</div>
                <h4 className="text-2xl font-serif font-bold mb-4">{v.title}</h4>
                <p className="text-white/50 font-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Culture */}
      <section className="py-24 bg-brand-paper">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div className="max-w-2xl">
                  <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.3em]">Our People</span>
                  <h2 className="text-4xl md:text-6xl font-serif font-bold mt-4 tracking-tighter">The Hands That <br /> <span className="text-brand-gold italic">Shape Your World</span></h2>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {[
                 { name: "Marcus Thorne", role: "Head of Construction", img: "marcus" },
                 { name: "Elena Rossi", role: "Landscape Architect", img: "elena" },
                 { name: "David Wu", role: "Civil Engineer", img: "david" },
                 { name: "Sarah Jenkins", role: "Client Relations", img: "sarah" },
               ].map((member, i) => (
                 <div key={i} className="group">
                    <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 bg-brand-charcoal mb-6">
                      <img
                        src={`https://picsum.photos/seed/${member.img}/600/800`}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <h4 className="text-xl font-serif font-bold text-brand-charcoal">{member.name}</h4>
                    <p className="text-xs uppercase font-bold tracking-widest text-brand-gold mt-1">{member.role}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Safety Commitment */}
      <section className="py-16 bg-white border-y border-brand-charcoal/5">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
          <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center shrink-0">
             <Shield className="text-brand-charcoal" size={40} />
          </div>
          <div>
            <h3 className="text-2xl font-serif font-bold uppercase tracking-widest mb-2">Zero-Harm Commitment</h3>
            <p className="text-brand-concrete font-light leading-relaxed italic">"Every member of the Atlas team is empowered to stop work if they identify a safety risk. Our safety culture is the foundation of our high-end delivery."</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
