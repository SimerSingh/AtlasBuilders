import { Mail, Phone, MapPin, Clock, Send, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { PHONE_NUMBER, EMAIL_ADDRESS, ADDRESS } from '../constants';

const Contact = () => {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="Available for consultations globally. Headquartered in New York."
      />

      <section className="py-24 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            {/* Info Col */}
            <div className="space-y-12">
              <div className="space-y-6">
                <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">Get In Touch</span>
                <h2 className="text-4xl md:text-6xl font-serif font-black uppercase tracking-tighter">Let's Discuss <br /> <span className="text-brand-gold italic">Your Site</span></h2>
                <p className="text-xl text-brand-concrete font-light leading-relaxed max-w-lg">
                  Whether it's a preliminary inquiry or a specific project requirement, our team is ready to provide expert guidance.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white flex items-center justify-center border border-brand-charcoal/5 shadow-sm text-brand-gold">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-concrete mb-1">Direct Call</h4>
                    <p className="text-xl font-serif font-bold text-brand-charcoal">{PHONE_NUMBER}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white flex items-center justify-center border border-brand-charcoal/5 shadow-sm text-brand-gold">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-concrete mb-1">Email Inquiries</h4>
                    <p className="text-xl font-serif font-bold text-brand-charcoal">{EMAIL_ADDRESS}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white flex items-center justify-center border border-brand-charcoal/5 shadow-sm text-brand-gold">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-concrete mb-1">Location</h4>
                    <p className="text-xl font-serif font-bold text-brand-charcoal truncate">{ADDRESS}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white flex items-center justify-center border border-brand-charcoal/5 shadow-sm text-brand-gold">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-concrete mb-1">Business Hours</h4>
                    <p className="text-xl font-serif font-bold text-brand-charcoal">Mon-Fri: 8:00 AM - 6:00 PM</p>
                    <p className="text-sm text-brand-concrete font-light">Emergency services available 24/7 for existing clients.</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-brand-charcoal/5">
                 <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-concrete mb-6">Follow Our Craft</h4>
                 <div className="flex space-x-6">
                    <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors"><Facebook size={20} /></a>
                    <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors"><Twitter size={20} /></a>
                    <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors"><Linkedin size={20} /></a>
                 </div>
              </div>
            </div>

            {/* Form Col */}
            <div className="bg-white p-12 shadow-2xl border border-brand-charcoal/5">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Full Name</label>
                      <input type="text" className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none" placeholder="John Doe" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Email Address</label>
                      <input type="email" className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none" placeholder="john@example.com" />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Phone Number</label>
                   <input type="tel" className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Nature of Inquiry</label>
                   <select className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none">
                      <option>Project Inquiry</option>
                      <option>Maintenance Request</option>
                      <option>Emergency Service</option>
                      <option>Press / Media</option>
                      <option>Careers</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Your Message</label>
                   <textarea className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none min-h-[150px]" placeholder="How can we help?" />
                </div>
                <button type="submit" className="w-full py-6 bg-brand-gold text-brand-charcoal font-bold uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-all flex items-center justify-center space-x-3">
                   <span>Send Inquiry</span> <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[50vh] bg-brand-charcoal overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
         <img
           src="https://picsum.photos/seed/map/1920/1080"
           alt="Map"
           className="w-full h-full object-cover opacity-50"
           referrerPolicy="no-referrer"
         />
      </section>
    </div>
  );
};

export default Contact;
