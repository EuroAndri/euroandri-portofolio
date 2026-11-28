import { useEffect, useState } from 'react';

const links = [
  { href: '#home', label: 'Beranda' },
  { href: '#about', label: 'Tentang Saya' },
  { href: '#projects', label: 'Project' },
  { href: '#skills', label: 'Keterampilan' },
  { href: '#education', label: 'Pendidikan' },
  { href: '#contact', label: 'Kontak' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-lg">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4"
      >
        <a href="#home" className="group flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 text-sm font-extrabold text-ink">
            EA
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-gray-200 sm:block group-hover:text-cyan-300">
            Euro Andri
          </span>
        </a>

        <button
          type="button"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {isOpen ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={active === href ? 'page' : undefined}
                className={`text-sm font-medium transition-colors hover:text-cyan-300 ${
                  active === href ? 'text-cyan-300' : 'text-gray-300'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ul
        id="mobile-menu"
        className={`${isOpen ? 'grid' : 'hidden'} gap-1 border-t border-white/10 bg-ink px-4 pb-4 pt-2 md:hidden`}
      >
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              onClick={() => setIsOpen(false)}
              className={`block rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/5 ${
                active === href ? 'text-cyan-300' : 'text-gray-300'
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Navbar;
