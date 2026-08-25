import Link from 'next/link';

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer-grid">
        <div><Link className="brand" href="/">ERD.</Link><p>Engineering, design, and thoughtful problem-solving.</p></div>
        <div><span className="micro">Navigate</span><Link href="/about">About</Link><Link href="/experience">Experience</Link><Link href="/projects">Projects</Link></div>
        <div><span className="micro">Connect</span><a href="mailto:edenrollaiza@gmail.com">Email</a><a href="https://github.com/edenrollaiza" target="_blank" rel="noreferrer">GitHub</a></div>
        <p className="footer-note">© 2026 Eden Rollaiza Doldol</p>
      </div>
    </footer>
  );
}
