import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, BarChart3, ClipboardCheck, Brain, GraduationCap, Search, Map, Rocket, CheckCircle, Star, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ParticleCanvas from '@/components/ParticleCanvas';
import { ScrollReveal, AnimatedCounter, SectionHeading } from '@/components/ScrollReveal';
import { useState, useCallback } from 'react';

const services = [
  { icon: Target, title: 'Strategy Consulting', desc: 'Define clear goals and actionable strategies to drive growth and performance.' },
  { icon: BarChart3, title: 'Business Consulting', desc: 'Enhance operational efficiency with data-driven insights and proven frameworks.' },
  { icon: ClipboardCheck, title: 'Project Management', desc: 'Deliver projects on time, within scope, and on budget using PMI standards.' },
  { icon: Brain, title: 'AI-Powered Solutions', desc: 'Leverage AI to improve decision-making and automate processes.' },
  { icon: GraduationCap, title: 'PMI Coaching & Training', desc: 'Upskill your team with industry-recognized project management practices.' },
];

const approachSteps = [
  { icon: Search, title: 'Discover', desc: 'Understand your challenges and goals' },
  { icon: Map, title: 'Plan', desc: 'Develop strategic roadmap and timeline' },
  { icon: Rocket, title: 'Execute', desc: 'Implement with precision and agility' },
  { icon: CheckCircle, title: 'Deliver', desc: 'Achieve measurable results on time' },
];

const trustedBy = ['Western Financial Group', 'PRICE Industries', 'Magellan Aerospace', 'Drone Delivery Canada', 'Thales Canada', 'Field Aviation', 'B/E Aerospace'];

const testimonials = [
  { quote: "Vaayo Vision transformed our project delivery process. Their PMI-based approach reduced our timeline by 30% while maintaining quality standards.", name: "Sarah Mitchell", role: "VP Operations", company: "Western Financial Group", rating: 5 },
  { quote: "Amit's expertise in managing complex aerospace programs is unmatched. He consistently delivers results that exceed expectations across multiple programs.", name: "Robert Kim", role: "Director of Programs", company: "Magellan Aerospace", rating: 5 },
  { quote: "The AI-powered solutions recommended by Vaayo Vision gave us insights we never thought possible. A true game-changer for our operations.", name: "David Lawson", role: "Chief Technology Officer", company: "Tech Innovation Corp", rating: 5 },
  { quote: "Outstanding project management and strategic guidance. Amit's leadership style brings out the best in cross-functional teams of any size.", name: "Jennifer Park", role: "Program Director", company: "PRICE Industries", rating: 5 },
];

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 40, prefix: '$', suffix: 'M+', label: 'Projects Delivered' },
  { value: 50, suffix: '+', label: 'Projects Completed' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

const HomePage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    document.title = 'Vaayo Vision Consulting | Project Management & Strategy';
  }, []);

  const nextTestimonial = useCallback(() => {
    setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setCurrentTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, [nextTestimonial]);

  return (
    <>
      {/* Hero */}
      <section data-testid="hero-section" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0F2C]">
        <ParticleCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0F2C]" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className="text-sm uppercase tracking-[0.25em] text-[#C9A84C] font-semibold mb-6 inline-block">
              Project Management & Strategy Consulting
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] tracking-tight mt-4">
              Turning Complex Ideas Into{' '}
              <span className="gold-gradient-text">Successful Results</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-2xl mx-auto leading-relaxed">
              15+ Years. $40M+ in Projects Delivered. Trusted Across Industries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/contact" data-testid="hero-consultation-btn" className="btn-gold px-8 py-4 text-sm inline-block">
                Get Free Consultation
              </Link>
              <Link to="/services" data-testid="hero-services-btn" className="btn-outline-gold px-8 py-4 text-sm inline-block">
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section data-testid="stats-section" className="relative py-16 bg-[#131A3F] border-y border-white/5">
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

      {/* About Snapshot */}
      <section data-testid="about-section" className="py-24 md:py-32 bg-[#0A0F2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#C9A84C]/10 to-transparent rounded-lg" />
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/b78c1847-d2bd-4918-93bc-598b6c1bfa62/images/23ea22cd3fa9eccc3cfc495b29b72506c44518b7a1ba05efd7554a190eccdbdb.png"
                  alt="Amit Thakur"
                  className="relative rounded-lg w-full object-cover aspect-[4/5]"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">About Us</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-3 tracking-tight">
                Forward-Thinking <span className="gold-gradient-text">Consulting</span>
              </h2>
              <p className="text-base md:text-lg text-slate-300 font-light mt-6 leading-relaxed">
                Vaayo Vision is a forward-thinking project management and consulting firm combining PMI-based methodologies, strategic consulting, and AI-powered solutions to deliver measurable success.
              </p>
              <p className="text-base md:text-lg text-slate-300 font-light mt-4 leading-relaxed">
                Led by <strong className="text-white">Amit Thakur — PMP, P.Eng, M.Sc</strong> — with 15+ years of proven leadership across Engineering, Manufacturing, Technology, and Aerospace industries.
              </p>
              <Link to="/about" data-testid="about-learn-more-btn" className="inline-flex items-center gap-2 text-[#C9A84C] font-semibold mt-8 hover:gap-3 transition-all duration-300">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section data-testid="services-section" className="py-24 md:py-32 bg-[#131A3F]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <SectionHeading overline="What We Offer" title="Our Services" subtitle="Comprehensive consulting solutions tailored to your business needs" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Link to="/services" data-testid={`service-card-${i}`} className="glass-card p-8 block h-full group">
                  <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center mb-6 group-hover:bg-[#C9A84C]/20 transition-colors duration-300">
                    <svc.icon className="w-6 h-6 text-[#C9A84C]" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-white mb-3">{svc.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{svc.desc}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section data-testid="approach-section" className="py-24 md:py-32 bg-[#0A0F2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <SectionHeading overline="How We Work" title="Our Approach" subtitle="A proven four-step methodology that ensures consistent results" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
            {approachSteps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.15} className="text-center relative">
                <div className="w-24 h-24 mx-auto rounded-full bg-[#C9A84C]/5 border border-[#C9A84C]/20 flex items-center justify-center mb-6 relative z-10">
                  <step.icon className="w-10 h-10 text-[#C9A84C]" />
                </div>
                <span className="text-xs text-[#C9A84C]/60 font-semibold uppercase tracking-widest">Step {i + 1}</span>
                <h3 className="text-xl font-serif font-semibold text-white mt-2">{step.title}</h3>
                <p className="text-sm text-slate-400 mt-2">{step.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section data-testid="trusted-section" className="py-16 bg-[#131A3F] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
          <p className="text-center text-sm uppercase tracking-[0.2em] text-slate-500 font-semibold">Trusted By Industry Leaders</p>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-16 animate-marquee whitespace-nowrap">
            {[...trustedBy, ...trustedBy].map((name, i) => (
              <span key={i} className="text-lg md:text-xl font-serif text-white/20 hover:text-[#C9A84C]/60 transition-colors duration-500 cursor-default select-none">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section data-testid="testimonials-section" className="py-24 md:py-32 bg-[#0A0F2C]">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <SectionHeading overline="Client Feedback" title="What Clients Say" />
          </ScrollReveal>
          <div className="relative">
            <div className="glass-card p-8 md:p-12" style={{ transform: 'none' }}>
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" />
                ))}
              </div>
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-lg md:text-xl text-slate-200 font-light italic leading-relaxed">
                  "{testimonials[currentTestimonial].quote}"
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#C9A84C]/20 flex items-center justify-center">
                    <span className="text-[#C9A84C] font-serif font-bold text-lg">{testimonials[currentTestimonial].name[0]}</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">{testimonials[currentTestimonial].name}</p>
                    <p className="text-sm text-slate-400">{testimonials[currentTestimonial].role}, {testimonials[currentTestimonial].company}</p>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={prevTestimonial} data-testid="testimonial-prev-btn" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all duration-300">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    data-testid={`testimonial-dot-${i}`}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentTestimonial ? 'bg-[#C9A84C] w-6' : 'bg-white/20 hover:bg-white/40'}`}
                  />
                ))}
              </div>
              <button onClick={nextTestimonial} data-testid="testimonial-next-btn" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all duration-300">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section data-testid="cta-section" className="py-24 md:py-32 bg-[#131A3F] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/5 via-transparent to-[#C9A84C]/5" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Ready to Take Your Projects to the{' '}
              <span className="gold-gradient-text">Next Level?</span>
            </h2>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-xl mx-auto">
              Let's discuss how we can help you achieve your business goals with proven methodologies and strategic expertise.
            </p>
            <Link to="/contact" data-testid="cta-consultation-btn" className="btn-gold px-10 py-4 text-sm inline-block mt-10">
              Book a Free Consultation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default HomePage;
