import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Award, Brain, Settings, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ScrollReveal, AnimatedCounter, SectionHeading } from '../components/ScrollReveal';
import { motion, useInView } from 'framer-motion';

const ProgressBar = ({ value, color, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${value}%` } : {}} transition={{ duration: 1.2, delay, ease: [0.25, 0.1, 0.25, 1] }} className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }} />
    </div>
  );
};

const features = [
  {
    icon: Clock, title: '15+ Years of Proven Experience', color: '#C9A84C', num: '01',
    desc: 'Led $40M+ in projects across Engineering, Manufacturing, Technology & Aerospace. Consistently delivering complex programs on time and within budget.',
    stats: [{ metric: '$40M+', label: 'Projects Managed', bar: 90 }, { metric: '50+', label: 'Team Members Led', bar: 65 }],
  },
  {
    icon: Award, title: 'PMI-Based Methodology', color: '#3B82F6', num: '02',
    desc: 'PMP certified with deep expertise in Agile, Waterfall & Hybrid delivery frameworks. Applying globally recognized standards to every project.',
    stats: [{ metric: '98%', label: 'On-Time Delivery', bar: 98 }, { metric: '3', label: 'Methodologies Mastered', bar: 60 }],
  },
  {
    icon: Brain, title: 'AI-Integrated Approach', color: '#10B981', num: '03',
    desc: 'Combining modern AI tools with proven consulting frameworks to deliver smarter, faster, and more data-driven project outcomes.',
    stats: [{ metric: '3x', label: 'Faster Decisions', bar: 85 }, { metric: '60%', label: 'Process Automation', bar: 60 }],
  },
  {
    icon: Settings, title: 'Prosci Change Management', color: '#8B5CF6', num: '04',
    desc: '5+ years of certified change leadership ensuring smooth transitions, stakeholder alignment, and lasting organizational transformation.',
    stats: [{ metric: '5+', label: 'Years Change Mgmt', bar: 50 }, { metric: '100%', label: 'Adoption Rate', bar: 100 }],
  },
];

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 40, prefix: '$', suffix: 'M+', label: 'Projects Delivered' },
  { value: 50, suffix: '+', label: 'Projects Completed' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

const trustedBy = [
  { name: 'Western Financial Group', industry: 'Financial Services' },
  { name: 'PRICE Industries', industry: 'Manufacturing' },
  { name: 'Magellan Aerospace', industry: 'Aerospace' },
  { name: 'Drone Delivery Canada', industry: 'Technology' },
  { name: 'Thales Canada', industry: 'Defense' },
  { name: 'Field Aviation', industry: 'Aviation' },
  { name: 'B/E Aerospace', industry: 'Aerospace' },
];

const WhyChooseUsPage = () => {
  useEffect(() => { document.title = 'Why Choose Us | Vaayo Vision Consulting'; }, []);

  return (
    <>
      {/* Hero */}
      <section data-testid="whyus-hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-[#10B981]/5 rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Our Differentiators</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">Why Choose <span className="gold-gradient-text">Us</span></h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">What sets Vaayo Vision apart from the rest.</p>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section data-testid="features-section" className="py-24 md:py-32 bg-[#0A0F2C] relative overflow-hidden">
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#C9A84C]/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feat, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div data-testid={`feature-card-${i}`} className="relative p-8 md:p-10 h-full rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden group hover:border-white/[0.12] transition-all duration-300" style={{ borderTopWidth: '2px', borderTopColor: `${feat.color}40` }}>
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `${feat.color}08` }} />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ background: `${feat.color}12`, border: `1px solid ${feat.color}25` }}>
                          <feat.icon className="w-7 h-7" style={{ color: feat.color }} />
                        </div>
                        <span className="text-4xl font-serif font-bold text-white/[0.05]">{feat.num}</span>
                      </div>
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif font-semibold text-white">{feat.title}</h3>
                    <p className="text-slate-300 font-light mt-3 leading-relaxed">{feat.desc}</p>
                    {/* Inline Stats */}
                    <div className="mt-6 pt-6 border-t border-white/[0.04]">
                      <div className="grid grid-cols-2 gap-6">
                        {feat.stats.map((s, j) => (
                          <div key={j}>
                            <span className="text-2xl font-serif font-bold" style={{ color: feat.color }}>{s.metric}</span>
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">{s.label}</p>
                            <div className="mt-2">
                              <ProgressBar value={s.bar} color={feat.color} delay={j * 0.2 + 0.3} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section data-testid="whyus-stats-section" className="py-20 bg-[#0D1235] border-y border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="relative p-6 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center group hover:border-[#C9A84C]/20 transition-all duration-300">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#C9A84C]">
                    <AnimatedCounter end={stat.value} prefix={stat.prefix || ''} suffix={stat.suffix} />
                  </div>
                  <p className="text-[10px] md:text-xs text-slate-500 mt-2 font-semibold uppercase tracking-[0.15em]">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section data-testid="whyus-trusted-section" className="py-20 bg-[#0A0F2C] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#3B82F6]/5 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <ScrollReveal>
            <SectionHeading overline="Our Partners" title="Trusted By Industry Leaders" />
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {trustedBy.map((client, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.04] text-center hover:border-[#C9A84C]/15 transition-all duration-300 group">
                  <span className="text-base font-serif font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">{client.name}</span>
                  <p className="text-[9px] text-slate-600 uppercase tracking-wider mt-1">{client.industry}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#0D1235] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A84C]/3 rounded-full blur-[200px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Ready?</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mt-4">Ready to Experience the <span className="gold-gradient-text">Difference?</span></h2>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-xl mx-auto">Partner with us and discover how proven expertise can transform your projects.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/contact" data-testid="whyus-cta-btn" className="btn-gold px-10 py-4 text-sm inline-flex items-center justify-center gap-2">Book a Free Consultation <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/case-studies" className="btn-outline-gold px-10 py-4 text-sm inline-flex items-center justify-center gap-2">View Case Studies <ArrowUpRight className="w-4 h-4" /></Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUsPage;
