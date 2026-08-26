import Link from 'next/link';
import Image from 'next/image';

const links = [
  ['About', '/about'], ['Experience', '/experience'], ['Projects', '/projects'],
  ['Toolkit', '/#toolkit'], ['Education', '/#education'], ['Contact', '/contact'],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand brand-mark" href="/" aria-label="Eden Rollaiza Doldol home">
        <Image src="/images/erd-logo-transparent.png" alt="" fill sizes="64px" priority />
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
      </nav>
      <Link className="button button-dark header-cta" href="/contact">Let&apos;s talk <span aria-hidden="true">→</span></Link>
      <details className="mobile-menu">
        <summary aria-label="Open navigation">Menu</summary>
        <nav aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</nav>
      </details>
    </header>
  );
}
