import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle2, Award, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import { TESTIMONIALS } from '../constants';

const Reviews = () => {
  return (
    <div>
      <PageHeader
        title="Client Reviews"
        subtitle="Real voices from the properties we've shaped. A legacy of satisfied visionary clients."
      />

      {/* Trust Metrics */}
      <section className="py-24 bg-brand-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
            <div className="space-y-2">
               <div className="text-6xl font-serif font-black text-brand-gold italic">5.0</div>
               <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="text-brand-gold fill-brand-gold" size={20} />)}
               </div>
               <p className="text-[10px] uppercase font-bold tracking-[0.3em] opacity-40">Google Rating</p>
            </div>
            <div className="space-y-4">
               <Users className="mx-auto text-brand-gold" size={40} />
               <div className="text-4xl font-serif font-bold">850+</div>
               <p className="text-[10px] uppercase font-bold tracking-[0.3em] opacity-40">Happy Clients</p>
            </div>
            <div className="space-y-4">
               <Award className="mx-auto text-brand-gold" size={40} />
               <div className="text-4xl font-serif font-bold">12</div>
               <p className="text-[10px] uppercase font-bold tracking-[0.3em] opacity-40">Industry Awards</p>
            </div>
            <div className="space-y-4">
               <TrendingUp className="mx-auto text-brand-gold" size={40} />
               <div className="text-4xl font-serif font-bold">98%</div>
               <p className="text-[10px] uppercase font-bold tracking-[0.3em] opacity-40">Retention Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Reviews */}
      <section className="py-24 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (idx % 2) * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-12 shadow-xl border border-brand-charcoal/5 relative"
              >
                <Quote className="absolute top-8 right-12 text-brand-paper" size={80} />
                <div className="relative z-10">
                   <div className="flex mb-8">
                      {[...Array(5)].map((_, i) => <Star key={i} className="text-brand-gold fill-brand-gold mr-1" size={16} />)}
                   </div>
                   <p className="text-2xl font-serif font-bold italic text-brand-charcoal mb-10 leading-relaxed italic">
                     "{t.content}"
                   </p>
                   <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-brand-charcoal rounded-full flex items-center justify-center text-brand-gold font-bold text-xl font-serif">
                         {t.name.charAt(0)}
                      </div>
                      <div>
                         <h4 className="font-bold text-brand-charcoal uppercase tracking-widest">{t.name}</h4>
                         <p className="text-xs text-brand-concrete font-medium mt-1 uppercase tracking-wider">{t.role}</p>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Content Placeholder */}
      <section className="py-24 bg-white border-t border-brand-charcoal/5">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-serif font-bold italic mb-4 uppercase">Video Evidence</h2>
               <p className="text-brand-concrete font-light">Watch our clients walk through their completed dream projects.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {[1, 2].map((v) => (
                 <div key={v} className="aspect-video bg-brand-charcoal relative group cursor-pointer overflow-hidden">
                    <img
                      src={`https://picsum.photos/seed/video${v}/1280/720?blur=2`}
                      alt="Thumbnail"
                      className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                          <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-brand-charcoal border-b-[10px] border-b-transparent ml-1"></div>
                       </div>
                    </div>
                    <div className="absolute bottom-10 left-10 text-white">
                       <h4 className="text-2xl font-serif font-bold uppercase tracking-widest shadow-sm">Estate Completion: Woodburn Manor</h4>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-charcoal text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
           <h2 className="text-4xl font-serif font-bold italic mb-6">Experience it Yourself</h2>
           <Link
             to="/quote"
             className="px-12 py-6 bg-brand-gold text-brand-charcoal font-bold uppercase tracking-widest hover:bg-white transition-all shadow-xl inline-block"
           >
             Start Your Project
           </Link>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
