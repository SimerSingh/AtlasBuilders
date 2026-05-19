import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Twitter, Hammer, Mail, Phone, MapPin } from 'lucide-react';
import { APP_NAME, PHONE_NUMBER, EMAIL_ADDRESS, ADDRESS, SERVICES } from '../../constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Col */}
          <div className="space-y-8">
            <Link to="/" className="flex items-baseline space-x-1.5">
              <span className="font-sans text-2xl tracking-tighter uppercase font-black text-white">
                Atlas
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-brand-gold">
                Building
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed font-light max-w-xs">
              Crafting premium architectural landscapes and precision construction for those who demand excellence. Licensed, insured, and dedicated to luxury craftsmanship.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-white/30 hover:text-brand-gold transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-white/30 hover:text-brand-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-white/30 hover:text-brand-gold transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-white/30 hover:text-brand-gold transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* quick links */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">Organization</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-[11px] uppercase tracking-widest font-bold text-white/40 hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/projects" className="text-[11px] uppercase tracking-widest font-bold text-white/40 hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link to="/reviews" className="text-[11px] uppercase tracking-widest font-bold text-white/40 hover:text-white transition-colors">Client Reviews</Link></li>
              <li><Link to="/contact" className="text-[11px] uppercase tracking-widest font-bold text-white/40 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* services */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">Specialties</h3>
            <ul className="space-y-4">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className="text-[11px] uppercase tracking-widest font-bold text-white/40 hover:text-white transition-colors">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">Headquarters</h3>
            <ul className="space-y-5">
              <li className="flex items-start space-x-4 text-white/50 text-sm font-light">
                <MapPin className="text-brand-gold shrink-0 mt-0.5" size={16} />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-center space-x-4 text-white/50 text-sm font-light">
                <Phone className="text-brand-gold shrink-0" size={16} />
                <span>{PHONE_NUMBER}</span>
              </li>
              <li className="flex items-center space-x-4 text-white/50 text-sm font-light">
                <Mail className="text-brand-gold shrink-0" size={16} />
                <span>{EMAIL_ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-white/20 text-[9px] uppercase tracking-[0.2em] font-bold">
          <p>© {currentYear} {APP_NAME}. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
