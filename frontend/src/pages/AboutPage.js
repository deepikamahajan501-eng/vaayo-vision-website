import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, Map, Rocket, CheckCircle, Award, Shield, BookOpen, Settings, Users, BarChart3, Briefcase, ArrowRight } from 'lucide-react';
import { ScrollReveal, SectionHeading } from '@/components/ScrollReveal';
import { motion, useInView } from 'framer-motion';

const credentials = [
  { abbr: 'PMP', title: 'Project Management Professional', icon: Award, color: '#C9A84C' },
  { abbr: 'P.Eng', title: 'Professional Engineer', icon: Shield, color: '#3B82F6' },
  { abbr: 'M.Sc', title: 'Mechanical & Manufacturing Engineering, University of Manitoba', icon: BookOpen, color: '#8B5CF6' },
  { abbr: 'Prosci', title: 'Certified Change Management Professional', icon: Settings, color: '#10B981' },
  { abbr: 'RMP', title: 'Risk Management Professional', icon: BarChart3, color: '#EF4444' },
  { abbr: 'CSM', title: 'Scrum Master Certified', icon: Users, color: '#06B6D4' },
  { abbr: 'GLSS', title: 'Green Belt Lean Six Sigma', icon: Briefcase, color: '#F59E0B' },
  { abbr: 'APM', title: 'Agile Project Management Certified', icon: Rocket, color: '#EC4899' },
];

const careerTimeline = [
  { period: '2025–2026', title: 'Senior Project Manager', company: 'Western Financial Group', color: '#3B82F6', industry: 'Financial Services' },
  { period: '2024–2025', title: 'Instructor', company: 'Red River College Polytechnic', color: '#06B6D4', industry: 'Education' },
  { period: '2021–2024', title: 'Lead Project Manager', company: 'PRICE Industries Inc', color: '#F59E0B', industry: 'Manufacturing' },
  { period: '2019–2020', title: 'Programs Manager', company: 'Magellan Aerospace', color: '#8B5CF6', industry: 'Aerospace' },
  { period: '2019', title: 'Programs Manager', company: 'Drone Delivery Canada', color: '#10B981', industry: 'Technology' },
  { period: '2018–2019', title: 'Project Manager', company: 'Thales Canada', color: '#EF4444', industry: 'Defense' },
  { period: '2016–2018', title: 'Program Manager', company: 'Field Aviation Inc', color: '#EC4899', industry: 'Aviation' },
  { period: '2011–2016', title: 'Project Manager', company: 'B/E Aerospace', color: '#C9A84C', industry: 'Aerospace' },
];

const approachSteps = [
  { icon: Search, title: 'Discover', desc: 'Deep-dive into your challenges, goals, and context', color: '#3B82F6' },
  { icon: Map, title: 'Plan', desc: 'Develop strategic roadmap with clear milestones', color: '#F59E0B' },
  { icon: Rocket, title: 'Execute', desc: 'Implement with precision using PMI frameworks', color: '#8B5CF6' },
  { icon: CheckCircle, title: 'Deliver', desc: 'Achieve measurable results and sustainable outcomes', color: '#10B981' },
];

const AboutPage = () => {
  useEffect(() => { document.title = 'About | Vaayo Vision Consulting'; }, []);

  return (
    <>
      {/* Hero Banner */}
      <section data-testid="about-hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(https://static.prod-images.emergentagent.com/jobs/b78c1847-d2bd-4918-93bc-598b6c1bfa62/images/9894210b8f090d09171a52d274f6e0e3faf4606ea930ba5907c85bc7aa73d6d2.png)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-[#8B5CF6]/5 rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">About Us</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">Our <span className="gold-gradient-text">Story</span></h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">Led by expertise. Driven by results. Powered by innovation.</p>
          </motion.div>
        </div>
      </section>

      {/* Founder Bio */}
      <section data-testid="founder-section" className="py-24 md:py-32 bg-[#0A0F2C] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#C9A84C]/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Meet The Founder</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mt-3 tracking-tight">
                Amit Thakur <span className="gold-gradient-text">PMP, P.Eng, M.Sc</span>
              </h2>
              <p className="text-base md:text-lg text-slate-300 font-light mt-6 leading-relaxed">A self-driven program manager with 15+ years of experience delivering projects on time with high profit margins across Engineering, Manufacturing, Technology, and Aerospace industries.</p>
              <p className="text-base md:text-lg text-slate-300 font-light mt-4 leading-relaxed">Led teams of 5 to 50 members managing projects worth more than $40M simultaneously. Combining deep technical expertise with strategic leadership to deliver transformative results.</p>
              <Link to="/contact" data-testid="founder-contact-btn" className="btn-gold px-8 py-3 text-sm inline-flex items-center gap-2 mt-8">Get in Touch <ArrowRight className="w-4 h-4" /></Link>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#C9A84C]/20 to-transparent" />
                <div className="relative overflow-hidden rounded-xl">
                  <img src="https://static.prod-images.emergentagent.com/jobs/b78c1847-d2bd-4918-93bc-598b6c1bfa62/images/23ea22cd3fa9eccc3cfc495b29b72506c44518b7a1ba05efd7554a190eccdbdb.png" alt="Amit Thakur" className="w-full object-cover aspect-[4/5] group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F2C] via-transparent to-transparent" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section data-testid="mission-vision-section" className="py-24 md:py-32 bg-[#0D1235] relative overflow-hidden">
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#10B981]/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal delay={0}>
              <div className="relative p-8 md:p-10 h-full rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden" style={{ borderLeftWidth: '3px', borderLeftColor: '#C9A84C40' }}>
                <div className="absolute top-4 right-4 text-6xl font-serif font-bold text-white/[0.03]">"</div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6" style={{ background: '#C9A84C15' }}>
                  <Rocket className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-white mb-4">Our Mission</h3>
                <p className="text-slate-300 font-light leading-relaxed">To empower businesses with strategic insights, PMI-driven project management, and AI-powered solutions that ensure successful delivery and sustainable growth.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="relative p-8 md:p-10 h-full rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden" style={{ borderLeftWidth: '3px', borderLeftColor: '#3B82F640' }}>
                <div className="absolute top-4 right-4 text-6xl font-serif font-bold text-white/[0.03]">"</div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6" style={{ background: '#3B82F615' }}>
                  <Search className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-white mb-4">Our Vision</h3>
                <p className="text-slate-300 font-light leading-relaxed">To become a globally trusted consulting partner recognized for transforming complex ideas into impactful results through strategy, technology, and intelligent execution.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section data-testid="credentials-section" className="py-24 md:py-32 bg-[#0A0F2C] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-[#C9A84C]/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <ScrollReveal>
            <SectionHeading overline="Qualifications" title="Credentials & Certifications" subtitle="Industry-recognized certifications that ensure the highest standards" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {credentials.map((cred, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div data-testid={`credential-card-${i}`} className="relative p-6 h-full rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden group hover:border-white/[0.12] transition-all duration-300" style={{ borderTopWidth: '2px', borderTopColor: `${cred.color}40` }}>
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `${cred.color}10` }} />
                  <div className="relative z-10 text-center">
                    <div className="w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4" style={{ background: `${cred.color}10`, border: `1px solid ${cred.color}25` }}>
                      <cred.icon className="w-6 h-6" style={{ color: cred.color }} />
                    </div>
                    <span className="text-xl font-serif font-bold" style={{ color: cred.color }}>{cred.abbr}</span>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{cred.title}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section data-testid="career-timeline-section" className="py-24 md:py-32 bg-[#0D1235] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#3B82F6]/5 rounded-full blur-[120px]" />
        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
          <ScrollReveal>
            <SectionHeading overline="Career Journey" title="Professional Experience" subtitle="A track record of excellence across leading organizations" />
          </ScrollReveal>
          <div className="relative">
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[2px]" style={{ background: 'linear-gradient(to bottom, #3B82F640, #F59E0B40, #8B5CF640, #10B98140, #EF444440, #EC489940, #C9A84C40, transparent)' }} />
            {careerTimeline.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="relative flex items-start gap-8 mb-8 pl-12 md:pl-16 group">
                  <div className="absolute left-[11px] md:left-[27px] w-4 h-4 rounded-full border-[3px] mt-1 z-10 transition-all duration-300 group-hover:scale-125" style={{ borderColor: item.color, background: '#0D1235' }} />
                  <div className="flex-grow p-5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-all duration-300" style={{ borderLeftWidth: '3px', borderLeftColor: `${item.color}30` }}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-serif font-semibold text-white">{item.title}</h3>
                        <p className="text-sm font-medium mt-1" style={{ color: item.color }}>{item.company}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider rounded" style={{ background: `${item.color}10`, color: item.color }}>{item.industry}</span>
                        <span className="text-xs text-slate-500 font-medium whitespace-nowrap">{item.period}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section data-testid="about-approach-section" className="py-24 md:py-32 bg-[#0A0F2C] relative overflow-hidden">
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
                  <span className="text-3xl font-serif font-bold" style={{ color: `${step.color}60` }}>0{i + 1}</span>
                </div>
                <h3 className="text-xl font-serif font-semibold text-white">{step.title}</h3>
                <p className="text-sm text-slate-400 mt-2 max-w-[200px] mx-auto">{step.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
