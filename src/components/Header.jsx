import { useEffect, useRef, useState } from 'react';
import { clinic, navigation } from '../content';

export function Brand({ onClick }) {
  return (
    <a href="#inicio" onClick={onClick} className="brand" aria-label="Dra. Camila Marçal, início">
      <img src="/images/logo-transparente.png" width="1254" height="1254" alt="" />
      <span>
        <strong>Camila Marçal</strong>
        <small>Harmonização facial</small>
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    function updateScroll() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? window.scrollY / height : 0;
      header.current.style.setProperty('--page-progress', Math.min(1, Math.max(0, progress)));
      header.current.classList.toggle('scrolled', window.scrollY > 18);
    }
    const observer = new ResizeObserver(updateScroll);
    observer.observe(document.body);
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateScroll);
    };
  }, []);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header ref={header} className="site-header" onKeyDown={closeOnEscape}>
      <div className="shell header-inner">
        <Brand onClick={() => setOpen(false)} />
        <button ref={menuButton} type="button" className="menu-toggle" aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Fechar menu' : 'Menu'}
        </button>
        <nav id="main-nav" className="main-nav" data-open={open} aria-label="Navegação principal">
          {navigation.map(({ id, title }) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{title}</a>)}
          <a className="button button--outline header-mobile-cta" href={clinic.whatsapp} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Agendar avaliação</a>
        </nav>
        <a className="button button--outline header-cta" href={clinic.whatsapp} target="_blank" rel="noreferrer">Agendar avaliação</a>
      </div>
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
