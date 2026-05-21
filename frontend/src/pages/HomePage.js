import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Target, BarChart3, ClipboardCheck, Brain, GraduationCap, Search, Map, Rocket, CheckCircle, Star, ArrowRight, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import ParticleCanvas from '@/components/ParticleCanvas';
import { ScrollReveal, AnimatedCounter, SectionHeading } from '@/components/ScrollReveal';
import { useState, useCallback } from 'react';

const services = [
  { icon: Target, title: 'Strategy Consulting', desc: 'Define clear goals and actionable strategies to drive growth and performance.', color: '#3B82F6', num: '01', stat: '30%', statLabel: 'Avg Growth' },
  { icon: BarChart3, title: 'Business Consulting', desc: 'Enhance operational efficiency with data-driven insights and proven frameworks.', color: '#F59E0B', num: '02', stat: '25%', statLabel: 'Cost Savings' },
  { icon: ClipboardCheck, title: 'Project Management', desc: 'Deliver projects on time, within scope, and on budget using PMI standards.', color: '#8B5CF6', num: '03', stat: '$40M+', statLabel: 'Delivered' },
  { icon: Brain, title: 'AI-Powered Solutions', desc: 'Leverage AI to improve decision-making and automate processes.', color: '#10B981', num: '04', stat: '3x', statLabel: 'Faster Decisions' },
  { icon: GraduationCap, title: 'PMI Coaching & Training', desc: 'Upskill your team with industry-recognized project management practices.', color: '#06B6D4', num: '05', stat: '150+', statLabel: 'Students Trained' },
];

const approachSteps = [
  { icon: Search, title: 'Discover', desc: 'Deep-dive into your challenges, goals, and organizational context', color: '#3B82F6' },
  { icon: Map, title: 'Plan', desc: 'Develop strategic roadmap with clear milestones and KPIs', color: '#F59E0B' },
  { icon: Rocket, title: 'Execute', desc: 'Implement with precision using Agile and PMI frameworks', color: '#8B5CF6' },
  { icon: CheckCircle, title: 'Deliver', desc: 'Achieve measurable results and ensure sustainable outcomes', color: '#10B981' },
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

const testimonials = [
  { quote: "Vaayo Vision transformed our project delivery process. Their PMI-based approach reduced our timeline by 30% while maintaining quality standards.", name: "Sarah Mitchell", role: "VP Operations", company: "Western Financial Group", color: '#3B82F6' },
  { quote: "Amit's expertise in managing complex aerospace programs is unmatched. He consistently delivers results that exceed expectations across multiple programs.", name: "Robert Kim", role: "Director of Programs", company: "Magellan Aerospace", color: '#8B5CF6' },
  { quote: "The AI-powered solutions recommended by Vaayo Vision gave us insights we never thought possible. A true game-changer for our operations.", name: "David Lawson", role: "Chief Technology Officer", company: "Tech Innovation Corp", color: '#10B981' },
  { quote: "Outstanding project management and strategic guidance. Amit's leadership style brings out the best in cross-functional teams of any size.", name: "Jennifer Park", role: "Program Director", company: "PRICE Industries", color: '#F59E0B' },
];

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience', icon: '~' },
  { value: 40, prefix: '$', suffix: 'M+', label: 'Projects Delivered', icon: '~' },
  { value: 50, suffix: '+', label: 'Projects Completed', icon: '~' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', icon: '~' },
];

const ProgressBar = ({ value, color, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-2">
      <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${value}%` } : {}} transition={{ duration: 1.2, delay, ease: [0.25, 0.1, 0.25, 1] }} className="h-full rounded-full" style={{ background: color }} />
    </div>
  );
};

const HomePage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => { document.title = 'Vaayo Vision Consulting | Project Management & Strategy'; }, []);

  const nextT = useCallback(() => setCurrentTestimonial(p => (p + 1) % testimonials.length), []);
  const prevT = useCallback(() => setCurrentTestimonial(p => (p - 1 + testimonials.length) % testimonials.length), []);
  useEffect(() => { const t = setInterval(nextT, 5000); return () => clearInterval(t); }, [nextT]);

  const t = testimonials[currentTestimonial];

  return (
    <>
      {/* Hero */}
      <section data-testid="hero-section" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0F2C]">
        <ParticleCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0F2C]" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
            <span className="text-sm uppercase tracking-[0.25em] text-[#C9A84C] font-semibold mb-6 inline-block">Project Management & Strategy Consulting</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] tracking-tight mt-4">
              Turning Complex Ideas Into{' '}<span className="gold-gradient-text">Successful Results</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-2xl mx-auto leading-relaxed">15+ Years. $40M+ in Projects Delivered. Trusted Across Industries.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/contact" data-testid="hero-consultation-btn" className="btn-gold px-8 py-4 text-sm inline-flex items-center justify-center gap-2">Get Free Consultation <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/services" data-testid="hero-services-btn" className="btn-outline-gold px-8 py-4 text-sm inline-block">Explore Services</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section data-testid="stats-section" className="relative py-16 bg-[#0D1235] border-y border-white/[0.04]">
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

      {/* About Snapshot */}
      <section data-testid="about-section" className="py-24 md:py-32 bg-[#0A0F2C] relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#C9A84C]/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#C9A84C]/20 to-transparent" />
                <div className="relative overflow-hidden rounded-xl">
                  <img src="https://static.prod-images.emergentagent.com/jobs/b78c1847-d2bd-4918-93bc-598b6c1bfa62/images/23ea22cd3fa9eccc3cfc495b29b72506c44518b7a1ba05efd7554a190eccdbdb.png" alt="Amit Thakur" className="w-full object-cover aspect-[4/5] group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F2C] via-transparent to-transparent" />
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">About Us</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-3 tracking-tight">Forward-Thinking <span className="gold-gradient-text">Consulting</span></h2>
              <p className="text-base md:text-lg text-slate-300 font-light mt-6 leading-relaxed">Vaayo Vision is a forward-thinking project management and consulting firm combining PMI-based methodologies, strategic consulting, and AI-powered solutions to deliver measurable success.</p>
              <p className="text-base md:text-lg text-slate-300 font-light mt-4 leading-relaxed">Led by <strong className="text-white">Amit Thakur — PMP, P.Eng, M.Sc</strong> — with 15+ years of proven leadership across Engineering, Manufacturing, Technology, and Aerospace industries.</p>
              <Link to="/about" data-testid="about-learn-more-btn" className="inline-flex items-center gap-2 text-[#C9A84C] font-semibold mt-8 hover:gap-3 transition-all duration-300">Learn More <ArrowRight className="w-4 h-4" /></Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section data-testid="services-section" className="py-24 md:py-32 bg-[#0D1235] relative overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#3B82F6]/5 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <ScrollReveal>
            <SectionHeading overline="What We Offer" title="Our Services" subtitle="Comprehensive consulting solutions tailored to your business needs" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <Link to="/services" data-testid={`service-card-${i}`} className="block h-full group">
                  <div className="relative p-8 h-full rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden transition-all duration-400 hover:border-white/[0.12] hover:bg-white/[0.04]" style={{ borderTopColor: `${svc.color}40`, borderTopWidth: '2px' }}>
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `${svc.color}10` }} />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: `${svc.color}15` }}>
                          <svc.icon className="w-6 h-6" style={{ color: svc.color }} />
                        </div>
                        <span className="text-3xl font-serif font-bold text-white/[0.06]">{svc.num}</span>
                      </div>
                      <h3 className="text-lg font-serif font-semibold text-white mb-2">{svc.title}</h3>
                      <p className="text-sm text-slate-400 font-light leading-relaxed">{svc.desc}</p>
                      <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between">
                        <div>
                          <span className="text-xl font-serif font-bold" style={{ color: svc.color }}>{svc.stat}</span>
                          <span className="text-[10px] text-slate-500 uppercase tracking-wider ml-2">{svc.statLabel}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white/40 group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section data-testid="approach-section" className="py-24 md:py-32 bg-[#0A0F2C] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A84C]/3 rounded-full blur-[200px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <ScrollReveal>
            <SectionHeading overline="How We Work" title="Our Approach" subtitle="A proven four-step methodology that ensures consistent results" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-16 left-[15%] right-[15%] h-[2px]" style={{ background: 'linear-gradient(90deg, #3B82F640, #F59E0B40, #8B5CF640, #10B98140)' }} />
            {approachSteps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.12} className="text-center relative">
                <div className="w-32 h-32 mx-auto rounded-full flex items-center justify-center mb-6 relative z-10 group" style={{ background: `${step.color}08`, border: `2px solid ${step.color}25` }}>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: `0 0 40px ${step.color}20` }} />
                  <div className="text-center">
                    <span className="text-3xl font-serif font-bold block" style={{ color: `${step.color}60` }}>0{i + 1}</span>
                  </div>
                </div>
                <h3 className="text-xl font-serif font-semibold text-white">{step.title}</h3>
                <p className="text-sm text-slate-400 mt-2 max-w-[200px] mx-auto">{step.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section data-testid="trusted-section" className="py-20 bg-[#0D1235] border-y border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <p className="text-center text-sm uppercase tracking-[0.2em] text-slate-500 font-semibold mb-10">Trusted By Industry Leaders</p>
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

      {/* Testimonials */}
      <section data-testid="testimonials-section" className="py-24 md:py-32 bg-[#0A0F2C] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full blur-[120px]" style={{ background: `${t.color}08` }} />
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
          <ScrollReveal>
            <SectionHeading overline="Client Feedback" title="What Clients Say" />
          </ScrollReveal>
          <div className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Company Side */}
              <motion.div key={`company-${currentTestimonial}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="lg:col-span-4 text-center lg:text-left">
                <div className="w-20 h-20 rounded-2xl mx-auto lg:mx-0 flex items-center justify-center mb-4" style={{ background: `${t.color}15`, border: `1px solid ${t.color}30` }}>
                  <span className="text-3xl font-serif font-bold" style={{ color: t.color }}>{t.name[0]}</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">{t.name}</h3>
                <p className="text-sm mt-1" style={{ color: t.color }}>{t.role}</p>
                <p className="text-xs text-slate-500 mt-1">{t.company}</p>
                <div className="flex gap-1 mt-4 justify-center lg:justify-start">
                  {[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />))}
                </div>
              </motion.div>
              {/* Quote Side */}
              <motion.div key={`quote-${currentTestimonial}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="lg:col-span-8">
                <div className="p-8 md:p-10 rounded-xl bg-white/[0.02] border border-white/[0.06] relative">
                  <Quote className="w-10 h-10 absolute top-6 right-6 opacity-10" style={{ color: t.color }} />
                  <p className="text-lg md:text-xl lg:text-2xl text-slate-200 font-light italic leading-relaxed">"{t.quote}"</p>
                </div>
              </motion.div>
            </div>
            <div className="flex items-center justify-center gap-4 mt-10">
              <button onClick={prevT} data-testid="testimonial-prev-btn" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all duration-300"><ChevronLeft className="w-5 h-5" /></button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (<button key={i} onClick={() => setCurrentTestimonial(i)} data-testid={`testimonial-dot-${i}`} className={`h-2 rounded-full transition-all duration-300 ${i === currentTestimonial ? 'w-8' : 'w-2 bg-white/20 hover:bg-white/40'}`} style={i === currentTestimonial ? { background: t.color } : {}} />))}
              </div>
              <button onClick={nextT} data-testid="testimonial-next-btn" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all duration-300"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section data-testid="cta-section" className="py-24 md:py-32 bg-[#0D1235] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A84C]/3 rounded-full blur-[200px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Ready?</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mt-4">Ready to Take Your Projects to the{' '}<span className="gold-gradient-text">Next Level?</span></h2>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-xl mx-auto">Let's discuss how we can help you achieve your business goals with proven methodologies and strategic expertise.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/contact" data-testid="cta-consultation-btn" className="btn-gold px-10 py-4 text-sm inline-flex items-center justify-center gap-2">Book a Free Consultation <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/case-studies" data-testid="cta-casestudies-btn" className="btn-outline-gold px-10 py-4 text-sm inline-block">View Case Studies</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default HomePage;
