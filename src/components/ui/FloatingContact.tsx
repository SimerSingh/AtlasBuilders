import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare } from 'lucide-react';
import { PHONE_NUMBER } from '../../constants';

const FloatingContact = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4 md:hidden">
      <AnimatePresence>
        <motion.a
          href={`tel:${PHONE_NUMBER}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-brand-charcoal text-white rounded-full flex items-center justify-center shadow-2xl border border-white/10"
        >
          <Phone />
        </motion.a>
        <motion.a
          href="/quote"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-brand-gold text-brand-charcoal rounded-full flex items-center justify-center shadow-2xl"
        >
          <MessageSquare />
        </motion.a>
      </AnimatePresence>
    </div>
  );
};

export default FloatingContact;
