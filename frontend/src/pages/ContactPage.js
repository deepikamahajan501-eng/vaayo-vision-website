import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'Contact | Vaayo Vision Consulting';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to send');
      toast.success('Message sent successfully! We\'ll be in touch soon.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      {/* Hero */}
      <section data-testid="contact-hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Get In Touch</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">
              Let's Build Something{' '}
              <span className="gold-gradient-text">Great Together</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">
              Ready to discuss your next project? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section data-testid="contact-form-section" className="py-24 md:py-32 bg-[#0A0F2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <ScrollReveal direction="left" className="lg:col-span-2">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">Contact Information</h2>
                <p className="text-slate-300 font-light mt-4 leading-relaxed">
                  Reach out to us for a free consultation. We're here to help you achieve your business goals.
                </p>
                <div className="mt-10 space-y-6">
                  <a href="tel:+14319992648" data-testid="contact-phone" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors duration-300">
                      <Phone className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Phone</p>
                      <p className="text-white font-medium group-hover:text-[#C9A84C] transition-colors duration-300">+1 431-999-2648</p>
                    </div>
                  </a>
                  <a href="mailto:vaayovision@gmail.com" data-testid="contact-email" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors duration-300">
                      <Mail className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Email</p>
                      <p className="text-white font-medium group-hover:text-[#C9A84C] transition-colors duration-300">vaayovision@gmail.com</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Location</p>
                      <p className="text-white font-medium">Canada</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <p className="text-sm text-slate-500 uppercase tracking-wider mb-4">Follow Us</p>
                  <div className="flex gap-3">
                    {[
                      { icon: Facebook, label: 'facebook' },
                      { icon: Instagram, label: 'instagram' },
                      { icon: Twitter, label: 'twitter' },
                      { icon: Youtube, label: 'youtube' },
                    ].map(({ icon: Icon, label }) => (
                      <a
                        key={label}
                        href="#"
                        data-testid={`contact-social-${label}`}
                        className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all duration-300"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal direction="right" className="lg:col-span-3">
              <form onSubmit={handleSubmit} data-testid="contact-form" className="glass-card p-8 md:p-10" style={{ transform: 'none' }}>
                <h3 className="text-2xl font-serif font-semibold text-white mb-8">Send us a Message</h3>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm text-slate-400 mb-2 font-medium">Name <span className="text-[#C9A84C]">*</span></label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      data-testid="contact-name-input"
                      placeholder="Your full name"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A84C]/50 focus:ring-1 focus:ring-[#C9A84C]/30 transition-all duration-300"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm text-slate-400 mb-2 font-medium">Email <span className="text-[#C9A84C]">*</span></label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        data-testid="contact-email-input"
                        placeholder="your@email.com"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A84C]/50 focus:ring-1 focus:ring-[#C9A84C]/30 transition-all duration-300"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm text-slate-400 mb-2 font-medium">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        data-testid="contact-phone-input"
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A84C]/50 focus:ring-1 focus:ring-[#C9A84C]/30 transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm text-slate-400 mb-2 font-medium">Message <span className="text-[#C9A84C]">*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      data-testid="contact-message-input"
                      placeholder="Tell us about your project..."
                      rows={5}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A84C]/50 focus:ring-1 focus:ring-[#C9A84C]/30 transition-all duration-300 resize-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="contact-submit-btn"
                    className="btn-gold w-full py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
