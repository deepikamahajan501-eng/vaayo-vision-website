import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => (
  <footer data-testid="footer" className="bg-[#070B20] border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <Link to="/" className="inline-block">
            <img src="https://customer-assets.emergentagent.com/job_amit-thakur-pmp/artifacts/nwm4qk7l_e35efe09-9a20-457a-bded-b2f2efab44fd.jpeg" alt="Vaayo Vision Consulting" className="h-12 w-auto object-contain" style={{ mixBlendMode: 'screen' }} />
          </Link>
          <p className="text-slate-400 text-sm mt-4 leading-relaxed">
            Forward-thinking project management and consulting firm delivering measurable success through PMI-based methodologies and AI-powered solutions.
          </p>
          <div className="flex gap-4 mt-6">
            {[
              { icon: Facebook, label: 'facebook' },
              { icon: Instagram, label: 'instagram' },
              { icon: Twitter, label: 'twitter' },
              { icon: Youtube, label: 'youtube' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                data-testid={`social-${label}`}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif font-semibold text-white mb-5 text-lg">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {[
              { label: 'Home', to: '/' },
              { label: 'About', to: '/about' },
              { label: 'Services', to: '/services' },
              { label: 'Why Us', to: '/why-us' },
              { label: 'Case Studies', to: '/case-studies' },
              { label: 'Contact', to: '/contact' },
            ].map(l => (
              <Link key={l.label} to={l.to} className="text-sm text-slate-400 hover:text-[#C9A84C] transition-colors duration-300">{l.label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif font-semibold text-white mb-5 text-lg">Services</h4>
          <div className="flex flex-col gap-3">
            {['Strategy Consulting', 'Business Consulting', 'Project Management', 'AI-Powered Solutions', 'PMI Coaching & Training'].map(s => (
              <Link key={s} to="/services" className="text-sm text-slate-400 hover:text-[#C9A84C] transition-colors duration-300">{s}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif font-semibold text-white mb-5 text-lg">Contact</h4>
          <div className="flex flex-col gap-4">
            <a href="tel:+14319992648" className="flex items-center gap-3 text-sm text-slate-400 hover:text-[#C9A84C] transition-colors duration-300">
              <Phone className="w-4 h-4 text-[#C9A84C]" />
              +1 431-999-2648
            </a>
            <a href="mailto:vaayovision@gmail.com" className="flex items-center gap-3 text-sm text-slate-400 hover:text-[#C9A84C] transition-colors duration-300">
              <Mail className="w-4 h-4 text-[#C9A84C]" />
              vaayovision@gmail.com
            </a>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-[#C9A84C]" />
              Canada
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Vaayo Vision Consulting. All rights reserved.</p>
        <p className="text-slate-600">Designed with precision and strategy</p>
      </div>
    </div>
  </footer>
);

export default Footer;
