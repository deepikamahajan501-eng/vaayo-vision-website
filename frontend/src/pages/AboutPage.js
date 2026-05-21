import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Map, Rocket, CheckCircle, Award, Shield, BookOpen, Settings, Users, BarChart3, Briefcase } from 'lucide-react';
import { ScrollReveal, SectionHeading } from '@/components/ScrollReveal';
import { motion } from 'framer-motion';

const credentials = [
  { abbr: 'PMP', title: 'Project Management Professional', icon: Award },
  { abbr: 'P.Eng', title: 'Professional Engineer', icon: Shield },
  { abbr: 'M.Sc', title: 'Mechanical & Manufacturing Engineering, University of Manitoba', icon: BookOpen },
  { abbr: 'Prosci', title: 'Certified Change Management Professional', icon: Settings },
  { abbr: 'RMP', title: 'Risk Management Professional', icon: BarChart3 },
  { abbr: 'CSM', title: 'Scrum Master Certified', icon: Users },
  { abbr: 'GLSS', title: 'Green Belt Lean Six Sigma', icon: Briefcase },
  { abbr: 'APM', title: 'Agile Project Management Certified', icon: Rocket },
];

const careerTimeline = [
  { period: '2025–2026', title: 'Senior Project Manager', company: 'Western Financial Group' },
  { period: '2024–2025', title: 'Instructor', company: 'Red River College Polytechnic' },
  { period: '2021–2024', title: 'Lead Project Manager', company: 'PRICE Industries Inc' },
  { period: '2019–2020', title: 'Programs Manager', company: 'Magellan Aerospace' },
  { period: '2019', title: 'Programs Manager', company: 'Drone Delivery Canada' },
  { period: '2018–2019', title: 'Project Manager', company: 'Thales Canada' },
  { period: '2016–2018', title: 'Program Manager', company: 'Field Aviation Inc' },
  { period: '2011–2016', title: 'Project Manager', company: 'B/E Aerospace' },
];

const approachSteps = [
  { icon: Search, title: 'Discover', desc: 'Understand your challenges and goals' },
  { icon: Map, title: 'Plan', desc: 'Develop strategic roadmap and timeline' },
  { icon: Rocket, title: 'Execute', desc: 'Implement with precision and agility' },
  { icon: CheckCircle, title: 'Deliver', desc: 'Achieve measurable results on time' },
];

const AboutPage = () => {
  useEffect(() => {
    document.title = 'About | Vaayo Vision Consulting';
  }, []);

  return (
    <>
      {/* Hero Banner */}
      <section data-testid="about-hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A0F2C] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131A3F] to-[#0A0F2C]" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(https://static.prod-images.emergentagent.com/jobs/b78c1847-d2bd-4918-93bc-598b6c1bfa62/images/9894210b8f090d09171a52d274f6e0e3faf4606ea930ba5907c85bc7aa73d6d2.png)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">About Us</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mt-4 tracking-tight">Our Story</h1>
            <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto">Led by expertise. Driven by results. Powered by innovation.</p>
          </motion.div>
        </div>
      </section>

      {/* Founder Bio */}
      <section data-testid="founder-section" className="py-24 md:py-32 bg-[#0A0F2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">Meet The Founder</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mt-3 tracking-tight">
                Amit Thakur <span className="gold-gradient-text">PMP, P.Eng, M.Sc</span>
              </h2>
              <p className="text-base md:text-lg text-slate-300 font-light mt-6 leading-relaxed">
                A self-driven program manager with 15+ years of experience delivering projects on time with high profit margins across Engineering, Manufacturing, Technology, and Aerospace industries.
              </p>
              <p className="text-base md:text-lg text-slate-300 font-light mt-4 leading-relaxed">
                Led teams of 5 to 50 members managing projects worth more than $40M simultaneously. Combining deep technical expertise with strategic leadership to deliver transformative results.
              </p>
              <Link to="/contact" data-testid="founder-contact-btn" className="btn-gold px-8 py-3 text-sm inline-block mt-8">
                Get in Touch
              </Link>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#C9A84C]/10 to-transparent rounded-lg" />
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/b78c1847-d2bd-4918-93bc-598b6c1bfa62/images/23ea22cd3fa9eccc3cfc495b29b72506c44518b7a1ba05efd7554a190eccdbdb.png"
                  alt="Amit Thakur - PMP, P.Eng, M.Sc"
                  className="relative rounded-lg w-full object-cover aspect-[4/5]"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section data-testid="mission-vision-section" className="py-24 md:py-32 bg-[#131A3F]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal delay={0}>
              <div className="glass-card p-8 md:p-10 h-full">
                <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center mb-6">
                  <Rocket className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-white mb-4">Our Mission</h3>
                <p className="text-slate-300 font-light leading-relaxed">
                  To empower businesses with strategic insights, PMI-driven project management, and AI-powered solutions that ensure successful delivery and sustainable growth.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="glass-card p-8 md:p-10 h-full">
                <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center mb-6">
                  <Search className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-white mb-4">Our Vision</h3>
                <p className="text-slate-300 font-light leading-relaxed">
                  To become a globally trusted consulting partner recognized for transforming complex ideas into impactful results through strategy, technology, and intelligent execution.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section data-testid="credentials-section" className="py-24 md:py-32 bg-[#0A0F2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <SectionHeading overline="Qualifications" title="Credentials & Certifications" subtitle="Industry-recognized certifications that ensure the highest standards" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {credentials.map((cred, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div data-testid={`credential-card-${i}`} className="glass-card p-6 text-center h-full">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/25 flex items-center justify-center mb-4">
                    <cred.icon className="w-6 h-6 text-[#C9A84C]" />
                  </div>
                  <span className="text-xl font-serif font-bold text-[#C9A84C]">{cred.abbr}</span>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">{cred.title}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section data-testid="career-timeline-section" className="py-24 md:py-32 bg-[#131A3F]">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <SectionHeading overline="Career Journey" title="Professional Experience" subtitle="A track record of excellence across leading organizations" />
          </ScrollReveal>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#C9A84C]/40 via-[#C9A84C]/20 to-transparent md:-translate-x-[1px]" />
            {careerTimeline.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className={`relative flex items-start gap-6 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} md:text-${i % 2 === 0 ? 'right' : 'left'}`}>
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#C9A84C] border-2 border-[#0A0F2C] -translate-x-[5px] md:-translate-x-[6px] mt-2 z-10" />
                  <div className="pl-10 md:pl-0 md:w-1/2">
                    <span className="text-xs text-[#C9A84C] font-semibold uppercase tracking-wider">{item.period}</span>
                    <h3 className="text-lg font-serif font-semibold text-white mt-1">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{item.company}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section data-testid="about-approach-section" className="py-24 md:py-32 bg-[#0A0F2C]">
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
    </>
  );
};

export default AboutPage;
