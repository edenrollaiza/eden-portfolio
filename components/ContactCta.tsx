import Link from 'next/link';

export function ContactCta() {
  return (
    <section className="contact-cta">
      <div className="page-shell contact-cta-grid">
        <p className="eyebrow light">Start a conversation</p>
        <h2>Let&apos;s build something meaningful.</h2>
        <p>Whether you need engineering, design, automation, or someone who understands both technology and business, I&apos;d love to hear about your project.</p>
        <Link className="button button-ivory" href="/contact">Start a conversation <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
