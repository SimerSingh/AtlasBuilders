import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  image?: string;
}

const PageHeader = ({ title, subtitle, image = "https://picsum.photos/seed/header/1920/600?blur=5" }: PageHeaderProps) => {
  return (
    <section className="relative h-[45vh] min-h-[450px] flex items-center justify-center bg-brand-charcoal overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover opacity-30 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/50 via-transparent to-brand-charcoal"></div>
      </div>
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-4 px-3 py-1 border border-brand-gold/50 text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em]">
            Atlas Standard
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase leading-[0.9]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-white/50 font-light max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHeader;
