import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, ChevronLeft, Upload, Send, TreePine, Hammer, Building2, Paintbrush } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { cn } from '../lib/utils';

const Quote = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    service: '',
    budget: '',
    timeline: '',
    description: '',
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const steps = [
    { title: 'Project Type', id: 1 },
    { title: 'Details', id: 2 },
    { title: 'Contact', id: 3 },
  ];

  const serviceOptions = [
    { id: 'landscaping', label: 'Landscaping', icon: <TreePine size={24} /> },
    { id: 'construction', label: 'Construction', icon: <Hammer size={24} /> },
    { id: 'commercial', label: 'Commercial', icon: <Building2 size={24} /> },
    { id: 'renovation', label: 'Renovation', icon: <Paintbrush size={24} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Request Quote"
        subtitle="The first step in defining your vision. Professional consultation and precise estimation starts here."
      />

      <section className="py-24 bg-brand-paper">
        <div className="max-w-4xl mx-auto px-4">
          {!submitted ? (
            <div className="bg-white p-8 md:p-12 shadow-2xl relative overflow-hidden">
              {/* Progress Bar */}
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  {steps.map((s) => (
                    <div
                      key={s.id}
                      className={cn(
                        "text-xs font-bold uppercase tracking-widest transition-colors",
                        step >= s.id ? "text-brand-gold" : "text-brand-concrete"
                      )}
                    >
                      Step {s.id}: {s.title}
                    </div>
                  ))}
                </div>
                <div className="h-1 bg-brand-paper rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-brand-gold"
                    initial={{ width: '0%' }}
                    animate={{ width: `${(step / steps.length) * 100}%` }}
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <h3 className="text-3xl font-serif font-bold">What service do you require?</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {serviceOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, service: opt.id })}
                            className={cn(
                              "flex flex-col items-center justify-center p-8 border-2 transition-all transition-all",
                              formData.service === opt.id
                                ? "border-brand-gold bg-brand-gold/5 text-brand-gold shadow-lg"
                                : "border-brand-paper hover:border-brand-gold/30 text-brand-concrete hover:text-brand-charcoal"
                            )}
                          >
                            <div className="mb-4">{opt.icon}</div>
                            <span className="text-xs font-bold uppercase tracking-widest">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <h3 className="text-3xl font-serif font-bold">Project Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Estimated Budget</label>
                          <select
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none text-brand-charcoal"
                          >
                            <option value="">Select Range</option>
                            <option value="50k-100k">$50k - $100k</option>
                            <option value="100k-250k">$100k - $250k</option>
                            <option value="250k-500k">$250k - $500k</option>
                            <option value="500k+">$500k+</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Expected Timeline</label>
                          <select
                            value={formData.timeline}
                            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                            className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none text-brand-charcoal"
                          >
                            <option value="">Select Timeline</option>
                            <option value="immediate">Immediate</option>
                            <option value="1-3-months">1-3 Months</option>
                            <option value="3-6-months">3-6 Months</option>
                            <option value="6-months+">6 Months+</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Project Description</label>
                        <textarea
                          placeholder="Tell us about your vision..."
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none text-brand-charcoal min-h-[150px]"
                        />
                      </div>
                      <div className="flex items-center justify-center border-2 border-dashed border-brand-paper p-8 text-center cursor-pointer hover:bg-brand-paper/50 transition-colors">
                        <div className="space-y-2">
                          <Upload className="mx-auto text-brand-gold" />
                          <p className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Upload Project Photos / Inspiration</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <h3 className="text-3xl font-serif font-bold">Contact Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Full Name</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none text-brand-charcoal"
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Email Address</label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none text-brand-charcoal"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Phone Number</label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none text-brand-charcoal"
                            placeholder="+1 (555) 000-0000"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-concrete">Property Address</label>
                          <input
                            type="text"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="w-full p-4 bg-brand-paper border-none focus:ring-2 focus:ring-brand-gold outline-none text-brand-charcoal"
                            placeholder="123 Luxury Ln, NYC"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-12 flex justify-between items-center bg-brand-paper p-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex items-center space-x-2 text-brand-charcoal font-bold uppercase text-xs tracking-widest hover:text-brand-gold transition-colors"
                    >
                      <ChevronLeft size={16} /> <span>Back</span>
                    </button>
                  ) : <div></div>}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={step === 1 && !formData.service}
                      className="bg-brand-gold text-brand-charcoal px-10 py-5 font-bold uppercase text-xs tracking-widest hover:bg-brand-charcoal hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      <span>Continue</span> <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="bg-brand-gold text-brand-charcoal px-10 py-5 font-bold uppercase text-xs tracking-widest hover:bg-brand-charcoal hover:text-white transition-all flex items-center space-x-2"
                    >
                      <span>Submit Request</span> <Send size={16} />
                    </button>
                  )}
                </div>
              </form>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center bg-white p-16 shadow-2xl"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-gold rounded-full mb-8">
                <CheckCircle2 className="text-brand-charcoal" size={40} />
              </div>
              <h2 className="text-4xl font-serif font-bold mb-4">Request Received</h2>
              <p className="text-lg text-brand-concrete font-light max-w-md mx-auto mb-10 leading-relaxed">
                Thank you for choosing Atlas. One of our project leads will contact you within 24 hours to schedule your consultation.
              </p>
              <a
                href="/"
                className="inline-block px-10 py-5 border border-brand-charcoal text-brand-charcoal font-bold uppercase text-xs tracking-widest hover:bg-brand-charcoal hover:text-white transition-all"
              >
                Return to Home
              </a>
            </motion.div>
          )}

          {/* Trusted Indicators */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center opacity-40">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-serif font-black mb-1">15+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-charcoal">Years Experience</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-serif font-black mb-1">850</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-charcoal">Projects Done</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-serif font-black mb-1">100%</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-charcoal">Licensed & Insured</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-serif font-black mb-1">5.0</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-charcoal">Star Rated</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Quote;
