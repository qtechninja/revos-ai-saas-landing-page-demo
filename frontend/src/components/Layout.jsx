import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import { useWaitlist } from './WaitlistModal';

const NAV_LINKS = [
  { to: '/',         label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/pricing',  label: 'Pricing' },
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen]   = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const { openModal }             = useWaitlist();
  const { pathname }              = useLocation();
  const isHome                    = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navBg = isHome && !scrolled
    ? 'bg-transparent'
    : 'bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm';

  const logoColor  = isHome && !scrolled ? 'text-white' : 'text-primary-600';
  const linkBase   = 'text-sm font-medium transition-colors duration-150';
  const linkColor  = isHome && !scrolled
    ? 'text-white/80 hover:text-white'
    : 'text-gray-600 hover:text-gray-900';
  const linkActive = isHome && !scrolled
    ? 'text-white font-semibold'
    : 'text-gray-900 font-semibold';
  const btnClass   = isHome && !scrolled
    ? 'px-4 py-2 text-sm font-semibold rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors'
    : 'btn-primary';

  return (
    <>
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg icon-gradient-purple flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className={`text-lg font-bold tracking-tight transition-colors duration-300 ${logoColor}`}>
                RevOS
              </span>
            </NavLink>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `${linkBase} ${isActive ? linkActive : linkColor}`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <button onClick={openModal} className={btnClass}>
                Get Started
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isHome && !scrolled
                  ? 'text-white hover:bg-white/10'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="menu-slide-down md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <div className="pt-2 border-t border-gray-100 mt-2">
                <button
                  onClick={() => { setMenuOpen(false); openModal(); }}
                  className="btn-primary w-full justify-center py-2.5"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <main>{children}</main>
    </>
  );
}
