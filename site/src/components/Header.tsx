import { t } from '../i18n/en';
import { ThemeToggle } from './ThemeToggle';

const LINKS = [
  ['', t.nav.home],
  ['search', t.nav.search],
  ['whats-new', t.nav.whatsNew],
  ['getting-started', t.nav.gettingStarted],
] as const;

export function Header({ section }: { section: string }) {
  return (
    <header className="header">
      <a className="brand" href="#/">
        {t.brand}
      </a>
      <nav>
        {LINKS.map(([path, label]) => (
          <a key={path} href={`#/${path}`} aria-current={section === path ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}
