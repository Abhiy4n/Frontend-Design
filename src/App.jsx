import { useEffect, useRef, useState } from 'react';
import playfulWordmark from '../design/logos/04-playful-wordmark.svg';
import heritageSeal from '../design/logos/01-heritage-mark.svg';

const links = [
  { label: 'Our Story', href: '#story' },
  { label: 'Our Plants', href: '#plants' },
  { label: 'Care Guides', href: '#care' },
  { label: 'Visit Us', href: '#visit' },
];

function ArrowUpRight({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 7h10v10M7 17 17 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.8 16.5a1 1 0 0 0 1.2-.3l.4-.4A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.5.4a1 1 0 0 0-.3 1.2 14 14 0 0 0 6.4 6.3Z" />
    </svg>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuActive, setMenuActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef(null);
  const menuPanelRef = useRef(null);

  const toggleMenu = () => {
    if (menuOpen) {
      setMenuOpen(false);
    } else {
      setMenuActive(true);
      setMenuOpen(true);
    }
  };
  const navigateFromMenu = () => {
    setMenuOpen(false);
    setMenuActive(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1081px)');
    const onDesktop = () => {
      if (desktop.matches) {
        setMenuOpen(false);
        setMenuActive(false);
      }
    };
    desktop.addEventListener('change', onDesktop);
    return () => desktop.removeEventListener('change', onDesktop);
  }, []);

  useEffect(() => {
    if (menuOpen || !menuActive) return;
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500;
    const timeout = window.setTimeout(() => setMenuActive(false), delay);
    return () => window.clearTimeout(timeout);
  }, [menuOpen, menuActive]);

  useEffect(() => {
    const main = document.querySelector('main');
    document.body.classList.toggle('menu-open', menuActive);
    if (main) main.inert = menuActive;
    return () => {
      document.body.classList.remove('menu-open');
      if (main) main.inert = false;
    };
  }, [menuActive]);

  useEffect(() => {
    if (menuOpen) menuToggleRef.current?.focus();

    const onKeyDown = (event) => {
      if (!menuOpen) return;
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = [menuToggleRef.current, ...menuPanelRef.current.querySelectorAll('a[href]')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-is-open' : ''}`}>
        <nav className="nav-pill" aria-label="Main navigation">
          <span className="nav-spacer" aria-hidden="true" />
          <a className="mobile-brand" href="#top" aria-label="Paruhang Nursery home" onClick={navigateFromMenu}>
            <img src={playfulWordmark} alt="" />
          </a>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
          <div className="nav-actions">
            <a className="nav-contact" href="#visit"><PhoneIcon /><span>Get in touch</span></a>
            <a className="nav-cta" href="#plants"><span>Explore plants</span><span className="nav-cta-icon"><ArrowUpRight /></span></a>
            <button ref={menuToggleRef} className="menu-toggle" type="button" onClick={toggleMenu} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu">
              <span /><span /><span />
            </button>
          </div>
          <div ref={menuPanelRef} className="mobile-panel" id="mobile-menu" role="dialog" aria-modal={menuOpen ? 'true' : undefined} aria-label="Menu" aria-hidden={!menuOpen} inert={!menuOpen}>
            <div className="mobile-panel-inner">
              <ul className="menu-links">
                <li style={{ '--item-index': 0 }}><a href="#top" onClick={navigateFromMenu}>Home</a></li>
                {links.map((link, index) => <li key={link.href} style={{ '--item-index': index + 1 }}><a href={link.href} onClick={navigateFromMenu}>{link.label}</a></li>)}
              </ul>
              <div className="menu-bottom">
                <a href="#visit" className="menu-contact" onClick={navigateFromMenu}><span className="menu-phone-icon"><PhoneIcon /></span>Get in touch</a>
                <a href="#plants" className="menu-bottom-cta" onClick={navigateFromMenu}>Explore plants <ArrowUpRight /></a>
              </div>
            </div>
          </div>
        </nav>
      </header>
      <div className={`menu-backdrop${menuActive ? ' is-present' : ''}${menuOpen ? ' is-visible' : ''}`} aria-hidden="true" onClick={() => setMenuOpen(false)} />
    </>
  );
}

function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <section className="hero" id="story">
          <p className="eyebrow">PARUHANG NURSERY · DESIGN STUDY</p>
          <h1>Growing something<br /><em>beautiful together.</em></h1>
          <p className="hero-copy">Healthy plants, thoughtful gardens, and a little more green for everyday spaces. A fresh visual direction for Paruhang Nursery.</p>
          <div className="hero-actions"><a className="hero-button" href="#plants">See the logo direction <span><ArrowUpRight /></span></a><a className="text-link" href="#care">View the details</a></div>
          <div className="hero-leaf hero-leaf-one" aria-hidden="true" /><div className="hero-leaf hero-leaf-two" aria-hidden="true" />
        </section>

        <section className="study-section" id="plants">
          <div className="section-heading"><p className="eyebrow">01 / LOGO EXPLORATION</p><h2>Two ways to grow.</h2><p>The first concept keeps the registration era seal. The new wordmark brings movement, warmth, and a small plant illustration into the lettering.</p></div>
          <div className="logo-grid">
            <article className="logo-card playful-card"><span className="card-number">A / Playful wordmark</span><img src={playfulWordmark} alt="Paruhang Nursery playful script wordmark" /><p>Warm yellow script, leaf green lettering, and a small potted sprout.</p></article>
            <article className="logo-card seal-card"><span className="card-number">B / Heritage seal</span><img src={heritageSeal} alt="Paruhang Nursery circular potted plant seal" /><p>A familiar circular mark for stamps, packaging, and profile images.</p></article>
          </div>
        </section>

        <section className="detail-strip" id="care"><div><span className="detail-dot" /> <strong>Rounded pill navigation</strong><p>Translucent cream, soft border, and a bright green action.</p></div><div><span className="detail-dot" /> <strong>Responsive menu</strong><p>A full-screen dark menu follows the reference on smaller screens.</p></div><div><span className="detail-dot" /> <strong>Ready for content</strong><p>Links and contact details can be connected when the site pages are ready.</p></div></section>
        <section className="visit-section" id="visit"><p className="eyebrow">PARUHANG NURSERY</p><h2>Rooted in nature.<br /><em>Made to feel alive.</em></h2></section>
      </main>
    </div>
  );
}

export default App;
