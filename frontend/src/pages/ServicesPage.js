import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Target, BarChart3, ClipboardCheck, Brain, GraduationCap, ArrowRight } from 'lucide-react';
import { ScrollReveal, SectionHeading } from '../components/ScrollReveal';
import { motion, useInView } from 'framer-motion';

const ProgressBar = ({ value, color, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${value}%` } : {}} transition={{ duration: 1.2, delay, ease: [0.25, 0.1, 0.25, 1] }} className="h-full rounded-full" style={{ background: color }} />
    </div>
  );
};

const services = [
  {
    icon: Target, title: 'Strategy Consulting', color: '#3B82F6', num: '01',
    desc: 'We help organizations define clear goals and actionable strategies to drive growth and performance.',
    bullets: ['Business strategy planning', 'Process optimization', 'Organizational alignment', 'Performance improvement'],
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
    stats: [{ metric: '30%', label: 'Avg Revenue Growth', bar: 30 }, { metric: '95%', label: 'Goal Achievement', bar: 95 }],
  },
  {
    icon: BarChart3, title: 'Business Consulting', color: '#F59E0B', num: '02',
    desc: 'Enhancing operational efficiency with data-driven insights and proven frameworks.',
    bullets: ['Business analysis', 'Workflow improvement', 'Cost optimization', 'Risk management'],
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    stats: [{ metric: '25%', label: 'Cost Reduction', bar: 25 }, { metric: '40%', label: 'Efficiency Gain', bar: 40 }],
  },
  {
    icon: ClipboardCheck, title: 'Project Management', color: '#8B5CF6', num: '03',
    desc: 'Deliver projects on time, within scope, and on budget using globally recognized PMI standards. With 15+ years of experience managing $40M+ in projects.',
    bullets: ['End-to-end project delivery', 'Agile, Waterfall & Hybrid methodologies', 'Project planning & scheduling', 'SOW / RFP Management'],
    img: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=800&q=80',
    stats: [{ metric: '$40M+', label: 'Projects Delivered', bar: 90 }, { metric: '98%', label: 'On-Time Rate', bar: 98 }],
  },
  {
    icon: Brain, title: 'AI-Powered Solutions', color: '#10B981', num: '04',
    desc: 'Leverage Artificial Intelligence to improve decision-making and automate processes.',
    bullets: ['AI strategy consulting', 'Process automation', 'Data analytics & insights', 'Predictive project planning'],
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    stats: [{ metric: '3x', label: 'Faster Decisions', bar: 85 }, { metric: '60%', label: 'Process Automation', bar: 60 }],
  },
  {
    icon: GraduationCap, title: 'PMI Coaching & Training', color: '#06B6D4', num: '05',
    desc: 'Upskill your team with industry-recognized project management practices. Taught 150+ students across 4 courses at Red River College Polytechnic.',
    bullets: ['PMI methodology training', 'PMP exam preparation support', 'Team capability building', 'One-on-one coaching sessions'],
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
    stats: [{ metric: '150+', label: 'Students Trained', bar: 88 }, { metric: '4.8/5', label: 'Satisfaction', bar: 96 }],
  },
];

const ServicesPage = () => {
  useEffect(() => { document.title = 'Services | Vaayo Vision Consulting'; }, []);

  return (
    <>
      {/* Hero */}
      <section data-testid="services-hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="absolute inset-0 opacity-8" style={{ backgroundImage: `url(https://static.prod-images.emergentagent.com/jobs/b78c1847-d2bd-4918-93bc-598b6c1bfa62/images/a273daf2584ba9a021d4f82b3f8470a8a7512adb3240c74a666ec5e269cf473a.png)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute top-20 left-1/4 w-80 h-80 bg-[#8B5CF6]/5 rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">What We Offer</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">Our <span className="gold-gradient-text">Services</span></h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">Comprehensive consulting solutions backed by 15+ years of proven expertise.</p>
          </motion.div>
        </div>
      </section>

      {/* Service Sections */}
      {services.map((svc, i) => (
        <section key={i} data-testid={`service-section-${i}`} className={`py-20 md:py-28 ${i % 2 === 0 ? 'bg-[#0A0F2C]' : 'bg-[#0D1235]'} relative overflow-hidden`}>
          <div className="absolute top-1/2 rounded-full blur-[120px] opacity-30" style={{ [i % 2 === 0 ? 'right' : 'left']: '0', width: '300px', height: '300px', background: `${svc.color}08`, transform: 'translateY(-50%)' }} />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${i % 2 !== 0 ? 'lg:[direction:rtl]' : ''}`}>
              {/* Image */}
              <ScrollReveal direction={i % 2 === 0 ? 'left' : 'right'} className="lg:col-span-5">
                <div className="relative group" style={{ direction: 'ltr' }}>
                  <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${svc.color}20, transparent)` }} />
                  <div className="relative overflow-hidden rounded-xl">
                    <img src={svc.img} alt={svc.title} className="w-full h-[280px] md:h-[380px] object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F2C] via-[#0A0F2C]/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center gap-3">
                      <span className="text-5xl font-serif font-bold" style={{ color: svc.color, opacity: 0.25 }}>{svc.num}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
              {/* Content */}
              <ScrollReveal direction={i % 2 === 0 ? 'right' : 'left'} className="lg:col-span-7">
                <div style={{ direction: 'ltr' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${svc.color}15` }}>
                      <svc.icon className="w-5 h-5" style={{ color: svc.color }} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">{svc.num} / 05</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">{svc.title}</h2>
                  <p className="text-slate-300 font-light mt-4 leading-relaxed">{svc.desc}</p>
                  <ul className="mt-6 space-y-3">
                    {svc.bullets.map((b, j) => (
                      <li key={j} className="flex items-center gap-3 text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: svc.color }} />
                        <span className="text-sm">{b}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Inline Stats */}
                  <div className="mt-8 p-5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="grid grid-cols-2 gap-6">
                      {svc.stats.map((s, j) => (
                        <div key={j}>
                          <span className="text-2xl font-serif font-bold" style={{ color: svc.color }}>{s.metric}</span>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">{s.label}</p>
                          <ProgressBar value={s.bar} color={svc.color} delay={j * 0.2} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link to="/contact" data-testid={`service-cta-${i}`} className="inline-flex items-center gap-2 font-semibold mt-6 hover:gap-3 transition-all duration-300" style={{ color: svc.color }}>
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#0D1235] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A84C]/3 rounded-full blur-[200px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Ready?</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mt-4">Need a Custom <span className="gold-gradient-text">Solution?</span></h2>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-xl mx-auto">Every business is unique. Let us create a tailored strategy that fits your specific needs.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/contact" data-testid="services-cta-btn" className="btn-gold px-10 py-4 text-sm inline-flex items-center justify-center gap-2">Book a Free Consultation <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/case-studies" className="btn-outline-gold px-10 py-4 text-sm inline-block">View Case Studies</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
