import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Clock, Users, DollarSign, ArrowRight, ArrowUpRight, Factory, Plane, Cpu, GraduationCap, Shield, Building, ChevronRight } from 'lucide-react';
import { ScrollReveal, SectionHeading } from '../components/ScrollReveal';
import { motion, useInView } from 'framer-motion';

const caseStudies = [
  {
    num: '01',
    company: 'Western Financial Group',
    industry: 'Financial Services',
    icon: Building,
    title: 'Streamlined Project Delivery for Financial Services',
    challenge: 'The organization faced delays in cross-departmental project execution, resulting in missed deadlines and budget overruns across multiple strategic initiatives.',
    solution: 'Implemented PMI-based project governance framework, restructured team workflows, and introduced Agile ceremonies for faster iteration and stakeholder alignment.',
    results: [
      { metric: '30%', label: 'Faster Delivery', bar: 30 },
      { metric: '25%', label: 'Cost Savings', bar: 25 },
      { metric: '15+', label: 'Projects On Schedule', bar: 75 },
    ],
    tags: ['Project Governance', 'Agile Transformation', 'Stakeholder Management'],
    img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    color: '#3B82F6',
  },
  {
    num: '02',
    company: 'PRICE Industries Inc',
    industry: 'Manufacturing',
    icon: Factory,
    title: 'Manufacturing Program Optimization at Scale',
    challenge: 'Managing multiple concurrent programs worth $8M+ with cross-functional teams while maintaining quality standards and tight production deadlines.',
    solution: 'Deployed hybrid Agile-Waterfall methodology, established PMO processes, and implemented risk management frameworks across all program streams.',
    results: [
      { metric: '$8M+', label: 'Delivered Under Budget', bar: 80 },
      { metric: '40%', label: 'Team Efficiency Gain', bar: 40 },
      { metric: '98%', label: 'On-Time Delivery', bar: 98 },
    ],
    tags: ['Hybrid Methodology', 'PMO Setup', 'Risk Management'],
    img: 'https://images.unsplash.com/photo-1581091212991-8891c7d4bd9b?w=800&q=80',
    color: '#F59E0B',
  },
  {
    num: '03',
    company: 'Magellan Aerospace',
    industry: 'Aerospace & Defense',
    icon: Plane,
    title: 'Multi-Program Aerospace Portfolio Management',
    challenge: 'Coordinating a $15M+ portfolio of complex aerospace manufacturing programs across multiple facilities with teams of 50+ members.',
    solution: 'Led end-to-end program management using PMI standards, implemented earned value management (EVM) for tracking, and established clear communication protocols.',
    results: [
      { metric: '$15M+', label: 'Portfolio Managed', bar: 90 },
      { metric: '50+', label: 'Team Members Led', bar: 65 },
      { metric: '100%', label: 'Standards Compliance', bar: 100 },
    ],
    tags: ['Portfolio Management', 'EVM', 'Team Leadership'],
    img: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80',
    color: '#8B5CF6',
  },
  {
    num: '04',
    company: 'Drone Delivery Canada',
    industry: 'Technology & Innovation',
    icon: Cpu,
    title: 'Scaling Drone Logistics Operations',
    challenge: 'Navigating the complexities of an emerging drone delivery market while managing regulatory compliance, technology development, and rapid scaling requirements.',
    solution: 'Developed strategic program roadmap integrating AI-powered route optimization, established vendor management processes, and aligned cross-functional teams around key milestones.',
    results: [
      { metric: '3x', label: 'Faster Milestones', bar: 85 },
      { metric: '20%', label: 'Cost Reduction', bar: 20 },
      { metric: '5', label: 'New Partnerships', bar: 50 },
    ],
    tags: ['AI Strategy', 'Vendor Management', 'Regulatory Compliance'],
    img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
    color: '#10B981',
  },
  {
    num: '05',
    company: 'Thales Canada',
    industry: 'Defense & Security',
    icon: Shield,
    title: 'Defense Systems Integration Program',
    challenge: 'Managing high-security defense integration projects with strict regulatory requirements, multiple stakeholders, and zero tolerance for delays.',
    solution: 'Applied Prosci change management alongside PMI project controls, established rigorous quality gates, and implemented real-time project dashboards for stakeholder visibility.',
    results: [
      { metric: '100%', label: 'Security Compliance', bar: 100 },
      { metric: '15%', label: 'Ahead of Schedule', bar: 45 },
      { metric: '0', label: 'Critical Defects', bar: 100 },
    ],
    tags: ['Change Management', 'Quality Assurance', 'Defense Compliance'],
    img: 'https://images.unsplash.com/photo-1580752300992-559f8e0734e0?w=800&q=80',
    color: '#EF4444',
  },
  {
    num: '06',
    company: 'Red River College Polytechnic',
    industry: 'Education',
    icon: GraduationCap,
    title: 'PMI Training Program for Next-Gen Project Managers',
    challenge: 'Developing and delivering a comprehensive project management curriculum that bridges academic theory with real-world industry practices.',
    solution: 'Designed 4 specialized courses covering Agile, Waterfall, Hybrid methodologies, and AI-integrated project management with hands-on case studies from industry experience.',
    results: [
      { metric: '150+', label: 'Students Trained', bar: 88 },
      { metric: '4', label: 'Courses Delivered', bar: 60 },
      { metric: '4.8/5', label: 'Satisfaction Rating', bar: 96 },
    ],
    tags: ['Curriculum Design', 'PMI Methodology', 'Mentorship'],
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
    color: '#06B6D4',
  },
];

const industries = ['Financial Services', 'Manufacturing', 'Aerospace & Defense', 'Technology', 'Defense & Security', 'Education'];

const ProgressBar = ({ value, color, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: `${value}%` } : {}}
        transition={{ duration: 1.2, delay: delay, ease: [0.25, 0.1, 0.25, 1] }}
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
      />
    </div>
  );
};

const CaseStudySection = ({ study, index, reversed }) => (
  <section
    data-testid={`case-study-${index}`}
    className={`py-20 md:py-28 ${index % 2 === 0 ? 'bg-[#0A0F2C]' : 'bg-[#0D1235]'}`}
  >
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${reversed ? 'lg:[direction:rtl]' : ''}`}>
        {/* Image Side */}
        <ScrollReveal direction={reversed ? 'right' : 'left'} className="lg:col-span-5">
          <div className="relative group" style={{ direction: 'ltr' }}>
            <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${study.color}30, transparent)` }} />
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={study.img}
                alt={study.title}
                className="w-full h-[280px] md:h-[360px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F2C] via-[#0A0F2C]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3">
                  <span className="text-5xl font-serif font-bold" style={{ color: study.color, opacity: 0.3 }}>{study.num}</span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded" style={{ background: `${study.color}20`, color: study.color }}>
                      {study.industry}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Content Side */}
        <ScrollReveal direction={reversed ? 'left' : 'right'} className="lg:col-span-7">
          <div style={{ direction: 'ltr' }}>
            <div className="flex items-center gap-3 mb-3">
              <study.icon className="w-5 h-5" style={{ color: study.color }} />
              <span className="text-sm font-medium" style={{ color: study.color }}>{study.company}</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight leading-tight">{study.title}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">The Challenge</h4>
                <p className="text-sm text-slate-300 font-light leading-relaxed">{study.challenge}</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Our Solution</h4>
                <p className="text-sm text-slate-300 font-light leading-relaxed">{study.solution}</p>
              </div>
            </div>

            {/* Results */}
            <div className="mt-8 p-6 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 mb-5">Key Results</h4>
              <div className="grid grid-cols-3 gap-6">
                {study.results.map((r, j) => (
                  <div key={j}>
                    <span className="text-2xl md:text-3xl font-serif font-bold" style={{ color: study.color }}>{r.metric}</span>
                    <p className="text-[11px] text-slate-500 uppercase tracking-wider mt-1">{r.label}</p>
                    <div className="mt-3">
                      <ProgressBar value={r.bar} color={study.color} delay={j * 0.2} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {study.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 text-[11px] text-slate-500 border border-white/[0.06] rounded-full">{tag}</span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

const CaseStudiesPage = () => {
  useEffect(() => {
    document.title = 'Case Studies | Vaayo Vision Consulting';
  }, []);

  return (
    <>
      {/* Hero */}
      <section data-testid="casestudies-hero" className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#3B82F6]/5 rounded-full blur-[100px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Proven Results</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">
              Case <span className="gold-gradient-text">Studies</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">
              Real projects. Measurable outcomes. Six industries. One proven methodology.
            </p>
          </motion.div>

          {/* Headline Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {[
              { value: '$40M+', label: 'Projects Managed', icon: DollarSign },
              { value: '6', label: 'Industries Served', icon: TrendingUp },
              { value: '50+', label: 'Team Members Led', icon: Users },
              { value: '98%', label: 'Success Rate', icon: Clock },
            ].map((s, i) => (
              <div key={i} className="relative p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] group hover:border-[#C9A84C]/20 transition-all duration-300">
                <s.icon className="w-4 h-4 text-[#C9A84C]/40 mb-2" />
                <div className="text-2xl md:text-3xl font-serif font-bold text-white">{s.value}</div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industry Strip */}
      <div className="bg-[#0D1235] border-y border-white/[0.04] py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-center flex-wrap gap-x-8 gap-y-2">
            {industries.map((ind, i) => (
              <span key={i} className="text-xs text-slate-500 uppercase tracking-[0.15em] font-medium whitespace-nowrap">
                {i > 0 && <span className="text-[#C9A84C]/20 mr-8">/</span>}
                {ind}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Sections */}
      {caseStudies.map((study, i) => (
        <CaseStudySection key={i} study={study} index={i} reversed={i % 2 !== 0} />
      ))}

      {/* Impact Summary */}
      <section data-testid="impact-summary" className="py-24 md:py-32 bg-[#0A0F2C] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F]/50 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <SectionHeading overline="Track Record" title="Cumulative Impact" subtitle="The numbers that define our commitment to excellence" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            {[
              { label: 'Average Delivery Improvement', value: '30%', desc: 'Projects delivered faster than industry benchmarks', color: '#C9A84C', bar: 30 },
              { label: 'Client Retention Rate', value: '98%', desc: 'Clients return for additional engagements', color: '#10B981', bar: 98 },
              { label: 'Budget Compliance', value: '95%', desc: 'Projects completed within approved budget', color: '#3B82F6', bar: 95 },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="p-8 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 mb-4">{item.label}</p>
                  <div className="text-5xl md:text-6xl font-serif font-bold mb-2" style={{ color: item.color }}>{item.value}</div>
                  <p className="text-sm text-slate-400 font-light mb-6">{item.desc}</p>
                  <ProgressBar value={item.bar} color={item.color} delay={0.3} />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#0D1235] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/5 via-transparent to-[#C9A84C]/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A84C]/3 rounded-full blur-[200px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Ready?</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mt-4">
              Your Success Story{' '}
              <span className="gold-gradient-text">Starts Here</span>
            </h2>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-xl mx-auto">
              Join the ranks of organizations that have transformed their project outcomes with Vaayo Vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/contact" data-testid="casestudies-cta-btn" className="btn-gold px-10 py-4 text-sm inline-flex items-center justify-center gap-2">
                Book a Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/services" data-testid="casestudies-services-btn" className="btn-outline-gold px-10 py-4 text-sm inline-flex items-center justify-center gap-2">
                Explore Our Services <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default CaseStudiesPage;
