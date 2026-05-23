import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/why-us', label: 'Why Us' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A0F2C]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        <Link to="/" data-testid="navbar-logo" className="flex items-center">
          <img src="https://customer-assets.emergentagent.com/job_amit-thakur-pmp/artifacts/nwm4qk7l_e35efe09-9a20-457a-bded-b2f2efab44fd.jpeg" alt="Vaayo Vision Consulting" className="h-12 md:h-14 w-auto object-contain" style={{ mixBlendMode: 'screen' }} />
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-[#C9A84C] after:transition-all after:duration-300 ${
                location.pathname === link.to
                  ? 'text-[#C9A84C] after:w-full'
                  : 'text-white/70 hover:text-[#C9A84C] after:w-0 hover:after:w-full'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            data-testid="nav-get-in-touch-btn"
            className="btn-gold px-6 py-2.5 text-sm"
          >
            Get in Touch
          </Link>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <button data-testid="mobile-menu-btn" className="text-white p-2 hover:text-[#C9A84C] transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-[#0A0F2C] border-l border-white/10 w-72">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <img src="https://customer-assets.emergentagent.com/job_amit-thakur-pmp/artifacts/nwm4qk7l_e35efe09-9a20-457a-bded-b2f2efab44fd.jpeg" alt="Vaayo Vision Consulting" className="h-10 w-auto object-contain mb-8" style={{ mixBlendMode: 'screen' }} />
            <div className="flex flex-col gap-6">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  data-testid={`mobile-nav-${link.label.toLowerCase().replace(' ', '-')}`}
                  className={`text-lg font-medium transition-colors duration-300 ${
                    location.pathname === link.to ? 'text-[#C9A84C]' : 'text-white/70 hover:text-[#C9A84C]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                data-testid="mobile-get-in-touch-btn"
                className="btn-gold px-6 py-3 text-center mt-4"
              >
                Get in Touch
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
