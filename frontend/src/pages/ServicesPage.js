import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, BarChart3, ClipboardCheck, Brain, GraduationCap, ArrowRight } from 'lucide-react';
import { ScrollReveal, SectionHeading } from '@/components/ScrollReveal';
import { motion } from 'framer-motion';

const services = [
  {
    icon: Target,
    title: 'Strategy Consulting',
    desc: 'We help organizations define clear goals and actionable strategies to drive growth and performance.',
    bullets: ['Business strategy planning', 'Process optimization', 'Organizational alignment', 'Performance improvement'],
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
  },
  {
    icon: BarChart3,
    title: 'Business Consulting',
    desc: 'Enhancing operational efficiency with data-driven insights and proven frameworks.',
    bullets: ['Business analysis', 'Workflow improvement', 'Cost optimization', 'Risk management'],
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
  {
    icon: ClipboardCheck,
    title: 'Project Management',
    desc: 'Deliver projects on time, within scope, and on budget using globally recognized PMI standards. With 15+ years of experience managing $40M+ in projects.',
    bullets: ['End-to-end project delivery', 'Agile, Waterfall & Hybrid methodologies', 'Project planning & scheduling', 'SOW / RFP Management'],
    img: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=800&q=80',
  },
  {
    icon: Brain,
    title: 'AI-Powered Solutions',
    desc: 'Leverage Artificial Intelligence to improve decision-making and automate processes.',
    bullets: ['AI strategy consulting', 'Process automation', 'Data analytics & insights', 'Predictive project planning'],
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
  },
  {
    icon: GraduationCap,
    title: 'PMI Coaching & Training',
    desc: 'Upskill your team with industry-recognized project management practices. Taught 150+ students across 4 courses at Red River College Polytechnic.',
    bullets: ['PMI methodology training', 'PMP exam preparation support', 'Team capability building', 'One-on-one coaching sessions'],
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
  },
];

const ServicesPage = () => {
  useEffect(() => {
    document.title = 'Services | Vaayo Vision Consulting';
  }, []);

  return (
    <>
      {/* Hero */}
      <section data-testid="services-hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="absolute inset-0 opacity-8" style={{ backgroundImage: `url(https://static.prod-images.emergentagent.com/jobs/b78c1847-d2bd-4918-93bc-598b6c1bfa62/images/a273daf2584ba9a021d4f82b3f8470a8a7512adb3240c74a666ec5e269cf473a.png)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">What We Offer</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">Our Services</h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">Comprehensive consulting solutions backed by 15+ years of proven expertise.</p>
          </motion.div>
        </div>
      </section>

      {/* Service Sections */}
      {services.map((svc, i) => (
        <section
          key={i}
          data-testid={`service-section-${i}`}
          className={`py-24 md:py-32 ${i % 2 === 0 ? 'bg-[#0A0F2C]' : 'bg-[#131A3F]'}`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 !== 0 ? 'lg:[direction:rtl]' : ''}`}>
              <ScrollReveal direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="relative overflow-hidden rounded-lg" style={{ direction: 'ltr' }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/10 to-transparent z-10" />
                  <img
                    src={svc.img}
                    alt={svc.title}
                    className="w-full h-[300px] md:h-[400px] object-cover"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal direction={i % 2 === 0 ? 'right' : 'left'}>
                <div style={{ direction: 'ltr' }}>
                  <div className="w-14 h-14 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center mb-6">
                    <svc.icon className="w-7 h-7 text-[#C9A84C]" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">{svc.title}</h2>
                  <p className="text-base md:text-lg text-slate-300 font-light mt-4 leading-relaxed">{svc.desc}</p>
                  <ul className="mt-6 space-y-3">
                    {svc.bullets.map((b, j) => (
                      <li key={j} className="flex items-center gap-3 text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0" />
                        <span className="text-sm">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" data-testid={`service-cta-${i}`} className="inline-flex items-center gap-2 text-[#C9A84C] font-semibold mt-8 hover:gap-3 transition-all duration-300">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#131A3F] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/5 via-transparent to-[#C9A84C]/5" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Need a Custom <span className="gold-gradient-text">Solution?</span>
            </h2>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-xl mx-auto">
              Every business is unique. Let us create a tailored strategy that fits your specific needs and goals.
            </p>
            <Link to="/contact" data-testid="services-cta-btn" className="btn-gold px-10 py-4 text-sm inline-block mt-10">
              Book a Free Consultation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
