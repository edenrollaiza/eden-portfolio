import Link from 'next/link';
import Image from 'next/image';
import { ContactLinks } from './ContactLinks';

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer-grid">
        <div><Link className="brand brand-mark footer-brand" href="/" aria-label="Eden Rollaiza Doldol home"><Image src="/images/erd-logo-transparent.png" alt="" fill sizes="72px" /></Link><p>Engineering, design, and thoughtful problem-solving.</p></div>
        <div><span className="micro">Navigate</span><Link href="/about">About</Link><Link href="/experience">Experience</Link><Link href="/projects">Projects</Link></div>
        <div className="footer-connect"><span className="micro">Connect</span><ContactLinks compact /></div>
        <p className="footer-note">© 2026 Eden Rollaiza Doldol</p>
      </div>
    </footer>
  );
}
