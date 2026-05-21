import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Award, Brain, Settings } from 'lucide-react';
import { ScrollReveal, AnimatedCounter, SectionHeading } from '@/components/ScrollReveal';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Clock,
    title: '15+ Years of Proven Experience',
    desc: 'Led $40M+ in projects across Engineering, Manufacturing, Technology & Aerospace. Consistently delivering complex programs on time and within budget.',
  },
  {
    icon: Award,
    title: 'PMI-Based Methodology',
    desc: 'PMP certified with deep expertise in Agile, Waterfall & Hybrid delivery frameworks. Applying globally recognized standards to every project.',
  },
  {
    icon: Brain,
    title: 'AI-Integrated Approach',
    desc: 'Combining modern AI tools with proven consulting frameworks to deliver smarter, faster, and more data-driven project outcomes.',
  },
  {
    icon: Settings,
    title: 'Prosci Change Management',
    desc: '5+ years of certified change leadership ensuring smooth transitions, stakeholder alignment, and lasting organizational transformation.',
  },
];

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 40, prefix: '$', suffix: 'M+', label: 'Projects Delivered' },
  { value: 50, suffix: '+', label: 'Projects Completed' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

const trustedBy = ['Western Financial Group', 'PRICE Industries', 'Magellan Aerospace', 'Drone Delivery Canada', 'Thales Canada', 'Field Aviation', 'B/E Aerospace'];

const WhyChooseUsPage = () => {
  useEffect(() => {
    document.title = 'Why Choose Us | Vaayo Vision Consulting';
  }, []);

  return (
    <>
      {/* Hero */}
      <section data-testid="whyus-hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Our Differentiators</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">Why Choose Us</h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">What sets Vaayo Vision apart from the rest.</p>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section data-testid="features-section" className="py-24 md:py-32 bg-[#0A0F2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feat, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <div data-testid={`feature-card-${i}`} className="glass-card p-8 md:p-10 h-full">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center flex-shrink-0">
                      <feat.icon className="w-8 h-8 text-[#C9A84C]" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-serif font-semibold text-white">{feat.title}</h3>
                      <p className="text-slate-300 font-light mt-3 leading-relaxed">{feat.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section data-testid="whyus-stats-section" className="py-20 bg-[#131A3F] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1} className="text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#C9A84C]">
                  <AnimatedCounter end={stat.value} prefix={stat.prefix || ''} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-slate-400 mt-2 font-medium uppercase tracking-wider">{stat.label}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section data-testid="whyus-trusted-section" className="py-20 bg-[#0A0F2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <SectionHeading overline="Our Partners" title="Trusted By Industry Leaders" />
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {trustedBy.map((name, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="glass-card p-6 text-center">
                  <span className="text-base font-serif text-white/40 hover:text-[#C9A84C]/70 transition-colors duration-300">{name}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#131A3F] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/5 via-transparent to-[#C9A84C]/5" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Ready to Experience the <span className="gold-gradient-text">Difference?</span>
            </h2>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-xl mx-auto">
              Partner with us and discover how proven expertise can transform your projects and business outcomes.
            </p>
            <Link to="/contact" data-testid="whyus-cta-btn" className="btn-gold px-10 py-4 text-sm inline-block mt-10">
              Book a Free Consultation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUsPage;
