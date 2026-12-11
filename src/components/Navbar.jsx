import { useEffect, useState } from 'react';
import { LOGO_IMAGE, NAV_LINKS } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('lock', menuOpen);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('lock');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        id="top"
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] backdrop-blur-xl border-b border-[var(--line)] shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
            : 'bg-[#14100c]/30 backdrop-blur-md border-b border-white/10'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <div className="wrap flex items-center justify-between h-[72px]">
          <a
            href="#home"
            aria-label="Tanahi Architectural, home"
            className={`flex items-center gap-3 font-[family-name:var(--serif)] text-[1.35rem] font-normal tracking-[0.28em] uppercase transition-colors duration-300 ${
              scrolled && !menuOpen ? 'text-[var(--ink)]' : 'text-[#f4efe8]'
            }`}
          >
            <img
              src={LOGO_IMAGE}
              alt="Tanahi Architectural logo"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border border-[var(--gold)]/40 shrink-0"
            />
            <span>
              Tanahi
              <small className="block font-[family-name:var(--sans)] text-[0.55rem] font-normal tracking-[0.4em] text-[var(--gold)] mt-[2px]">
                Architectural
              </small>
            </span>
          </a>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`md:hidden relative z-[60] w-11 h-11 bg-transparent border-0 cursor-pointer ${
              menuOpen || !scrolled ? 'text-[#f4efe8]' : 'text-[var(--ink)]'
            }`}
          >
            <span
              className={`absolute left-[10px] right-[10px] h-px bg-current transition-all duration-300 ${
                menuOpen ? 'top-[21px] rotate-45' : 'top-[17px]'
              }`}
            />
            <span
              className={`absolute left-[10px] right-[10px] h-px bg-current transition-all duration-300 ${
                menuOpen ? 'top-[21px] -rotate-45' : 'top-[26px]'
              }`}
            />
          </button>

          <ul className="hidden md:flex gap-9 list-none p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative py-1.5 text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[var(--gold)] after:scale-x-0 after:origin-right after:transition-transform after:duration-500 hover:after:scale-x-100 hover:after:origin-left ${
                    scrolled ? 'text-[var(--ink)]' : 'text-[#f4efe8]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Mobile full-screen drawer (outside header so backdrop-filter does not trap fixed positioning) */}
      <div
        id="menu"
        aria-hidden={!menuOpen}
        className={`md:hidden fixed inset-0 z-40 bg-[#14100c] flex flex-col justify-center items-center gap-8 transition-[clip-path] duration-700 ${
          menuOpen
            ? '[clip-path:circle(150%_at_100%_0)] pointer-events-auto'
            : '[clip-path:circle(0_at_100%_0)] pointer-events-none'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-[family-name:var(--serif)] text-[2.2rem] font-light tracking-[0.05em] text-[#f4efe8] hover:text-[var(--gold)] transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
