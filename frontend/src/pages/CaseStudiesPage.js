import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Clock, Users, DollarSign, ArrowRight, Factory, Plane, Cpu, GraduationCap, Shield, Building } from 'lucide-react';
import { ScrollReveal, SectionHeading } from '@/components/ScrollReveal';
import { motion } from 'framer-motion';

const caseStudies = [
  {
    company: 'Western Financial Group',
    industry: 'Financial Services',
    icon: Building,
    title: 'Streamlined Project Delivery for Financial Services',
    challenge: 'The organization faced delays in cross-departmental project execution, resulting in missed deadlines and budget overruns across multiple strategic initiatives.',
    solution: 'Implemented PMI-based project governance framework, restructured team workflows, and introduced Agile ceremonies for faster iteration and stakeholder alignment.',
    results: [
      { metric: '30%', label: 'Reduction in delivery timeline' },
      { metric: '25%', label: 'Cost savings achieved' },
      { metric: '15+', label: 'Projects delivered on schedule' },
    ],
    tags: ['Project Governance', 'Agile Transformation', 'Stakeholder Management'],
    featured: true,
  },
  {
    company: 'PRICE Industries Inc',
    industry: 'Manufacturing',
    icon: Factory,
    title: 'Manufacturing Program Optimization at Scale',
    challenge: 'Managing multiple concurrent programs worth $8M+ with cross-functional teams while maintaining quality standards and tight production deadlines.',
    solution: 'Deployed hybrid Agile-Waterfall methodology, established PMO processes, and implemented risk management frameworks across all program streams.',
    results: [
      { metric: '$8M+', label: 'Programs delivered under budget' },
      { metric: '40%', label: 'Improvement in team efficiency' },
      { metric: '98%', label: 'On-time delivery rate' },
    ],
    tags: ['Hybrid Methodology', 'PMO Setup', 'Risk Management'],
    featured: false,
  },
  {
    company: 'Magellan Aerospace',
    industry: 'Aerospace & Defense',
    icon: Plane,
    title: 'Multi-Program Aerospace Portfolio Management',
    challenge: 'Coordinating a $15M+ portfolio of complex aerospace manufacturing programs across multiple facilities with teams of 50+ members.',
    solution: 'Led end-to-end program management using PMI standards, implemented earned value management (EVM) for tracking, and established clear communication protocols.',
    results: [
      { metric: '$15M+', label: 'Portfolio managed simultaneously' },
      { metric: '50+', label: 'Team members coordinated' },
      { metric: '100%', label: 'Compliance with aerospace standards' },
    ],
    tags: ['Portfolio Management', 'EVM', 'Team Leadership'],
    featured: false,
  },
  {
    company: 'Drone Delivery Canada',
    industry: 'Technology & Innovation',
    icon: Cpu,
    title: 'Scaling Drone Logistics Operations',
    challenge: 'Navigating the complexities of an emerging drone delivery market while managing regulatory compliance, technology development, and rapid scaling requirements.',
    solution: 'Developed strategic program roadmap integrating AI-powered route optimization, established vendor management processes, and aligned cross-functional teams around key milestones.',
    results: [
      { metric: '3x', label: 'Faster program milestone delivery' },
      { metric: '20%', label: 'Reduction in operational costs' },
      { metric: '5', label: 'New strategic partnerships secured' },
    ],
    tags: ['AI Strategy', 'Vendor Management', 'Regulatory Compliance'],
    featured: false,
  },
  {
    company: 'Thales Canada',
    industry: 'Defense & Security',
    icon: Shield,
    title: 'Defense Systems Integration Program',
    challenge: 'Managing high-security defense integration projects with strict regulatory requirements, multiple stakeholders, and zero tolerance for delays.',
    solution: 'Applied Prosci change management alongside PMI project controls, established rigorous quality gates, and implemented real-time project dashboards for stakeholder visibility.',
    results: [
      { metric: '100%', label: 'Security compliance maintained' },
      { metric: '15%', label: 'Ahead of original schedule' },
      { metric: '0', label: 'Critical defects at delivery' },
    ],
    tags: ['Change Management', 'Quality Assurance', 'Defense Compliance'],
    featured: false,
  },
  {
    company: 'Red River College Polytechnic',
    industry: 'Education',
    icon: GraduationCap,
    title: 'PMI Training Program for Next-Gen Project Managers',
    challenge: 'Developing and delivering a comprehensive project management curriculum that bridges academic theory with real-world industry practices.',
    solution: 'Designed 4 specialized courses covering Agile, Waterfall, Hybrid methodologies, and AI-integrated project management with hands-on case studies from industry experience.',
    results: [
      { metric: '150+', label: 'Students trained successfully' },
      { metric: '4', label: 'Courses designed and delivered' },
      { metric: '4.8/5', label: 'Average student satisfaction' },
    ],
    tags: ['Curriculum Design', 'PMI Methodology', 'Mentorship'],
    featured: false,
  },
];

const CaseStudiesPage = () => {
  useEffect(() => {
    document.title = 'Case Studies | Vaayo Vision Consulting';
  }, []);

  const featured = caseStudies[0];
  const others = caseStudies.slice(1);

  return (
    <>
      {/* Hero */}
      <section data-testid="casestudies-hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Proven Results</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">Case Studies</h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">
              Real projects. Measurable outcomes. See how we've delivered transformative results across industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section data-testid="featured-case-study" className="py-24 md:py-32 bg-[#0A0F2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="glass-card p-8 md:p-12 relative overflow-hidden" style={{ transform: 'none' }}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full blur-[100px]" />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/20">
                    Featured
                  </span>
                  <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-white/5 text-slate-400 border border-white/10">
                    {featured.industry}
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <featured.icon className="w-6 h-6 text-[#C9A84C]" />
                      <span className="text-sm text-slate-400 font-medium">{featured.company}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">{featured.title}</h2>
                    <div className="mt-6 space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-[#C9A84C] uppercase tracking-wider mb-2">Challenge</h4>
                        <p className="text-slate-300 font-light leading-relaxed">{featured.challenge}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#C9A84C] uppercase tracking-wider mb-2">Solution</h4>
                        <p className="text-slate-300 font-light leading-relaxed">{featured.solution}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-6">
                      {featured.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 text-xs text-slate-400 border border-white/10 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="text-sm font-semibold text-[#C9A84C] uppercase tracking-wider mb-6">Key Results</h4>
                    <div className="space-y-6">
                      {featured.results.map((r, i) => (
                        <div key={i} className="flex items-center gap-5">
                          <span className="text-4xl md:text-5xl font-serif font-bold text-[#C9A84C] min-w-[120px]">{r.metric}</span>
                          <span className="text-slate-300 font-light">{r.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Other Case Studies Grid */}
      <section data-testid="case-studies-grid" className="py-24 md:py-32 bg-[#131A3F]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <SectionHeading overline="Portfolio" title="More Success Stories" subtitle="Delivering excellence across diverse industries and complex programs" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((study, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div data-testid={`case-study-card-${i}`} className="glass-card p-8 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-white/5 text-slate-400 border border-white/10">
                      {study.industry}
                    </span>
                    <study.icon className="w-5 h-5 text-[#C9A84C]/50" />
                  </div>
                  <span className="text-sm text-[#C9A84C] font-medium">{study.company}</span>
                  <h3 className="text-lg font-serif font-semibold text-white mt-2 leading-snug">{study.title}</h3>
                  <p className="text-sm text-slate-400 font-light mt-3 leading-relaxed flex-grow">{study.challenge}</p>
                  <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/5">
                    {study.results.map((r, j) => (
                      <div key={j} className="text-center">
                        <span className="text-lg font-serif font-bold text-[#C9A84C]">{r.metric}</span>
                        <p className="text-[10px] text-slate-500 mt-1 leading-tight uppercase tracking-wider">{r.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Summary */}
      <section data-testid="impact-summary" className="py-20 bg-[#0A0F2C] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: DollarSign, value: '$40M+', label: 'Total Projects Managed' },
              { icon: Users, value: '50+', label: 'Team Members Led' },
              { icon: Clock, value: '15+', label: 'Years of Experience' },
              { icon: TrendingUp, value: '98%', label: 'Client Satisfaction' },
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1} className="text-center">
                <stat.icon className="w-8 h-8 text-[#C9A84C]/40 mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-serif font-bold text-[#C9A84C]">{stat.value}</div>
                <p className="text-sm text-slate-400 mt-1 uppercase tracking-wider">{stat.label}</p>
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
              Your Success Story <span className="gold-gradient-text">Starts Here</span>
            </h2>
            <p className="text-base md:text-lg text-slate-300 font-light mt-6 max-w-xl mx-auto">
              Let's discuss how we can deliver similar results for your organization.
            </p>
            <Link to="/contact" data-testid="casestudies-cta-btn" className="btn-gold px-10 py-4 text-sm inline-block mt-10">
              Book a Free Consultation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default CaseStudiesPage;
