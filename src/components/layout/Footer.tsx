import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Logo } from './Logo';
import { MiniRibbon } from '@/components/art/Ribbons';

const footerLinks = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Curriculum', href: '/#curriculum' },
      { label: 'Sample interview', href: '/interview' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Manifesto', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press kit', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Engineering blog', href: '#' },
      { label: 'Rubric library', href: '#' },
      { label: 'Changelog', href: '#' },
      { label: 'Support', href: '#' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-cream-100">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[120%] -translate-x-1/2 opacity-60">
        <MiniRibbon className="h-full w-full" />
      </div>

      <Container size="wide" className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-20">
          <div className="flex flex-col gap-5">
            <Logo size="lg" />
            <p className="max-w-xs text-pretty text-sm leading-relaxed text-ink-muted">
              Adaptive technical interviews for modern AI engineers. A premium assessment
              experience that meets you where you are.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {['Twitter', 'LinkedIn', 'GitHub'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="group inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition-colors hover:text-violet"
                >
                  {s}
                  <ArrowUpRight size={12} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-violet"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line py-8 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} InterVue AI. Crafted for modern AI engineers.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-ink-muted hover:text-ink">
              Privacy
            </a>
            <a href="#" className="text-xs text-ink-muted hover:text-ink">
              Terms
            </a>
            <a href="#" className="text-xs text-ink-muted hover:text-ink">
              Security
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
