import type { SimpleIcon } from 'simple-icons';
import { siGithub, siGmail, siWhatsapp } from 'simple-icons';

const contacts: Array<{ label: string; value: string; href: string; icon: SimpleIcon }> = [
  {
    label: 'Email',
    value: 'edenrollaiza@gmail.com',
    href: 'mailto:edenrollaiza@gmail.com',
    icon: siGmail,
  },
  {
    label: 'WhatsApp',
    value: '+63 968 721 0725',
    href: 'https://wa.me/639687210725',
    icon: siWhatsapp,
  },
  {
    label: 'GitHub',
    value: '@edenrollaiza',
    href: 'https://github.com/edenrollaiza',
    icon: siGithub,
  },
];

export function ContactLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`contact-links${compact ? ' contact-links-compact' : ''}`}>
      {contacts.map(({ label, value, href, icon }) => (
        <a
          key={label}
          className="contact-link-card"
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer' : undefined}
          aria-label={`${label}: ${value}`}
        >
          <span className="contact-link-icon" style={{ color: `#${icon.hex}` }}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon.path} /></svg>
          </span>
          <span><small>{label}</small><strong>{value}</strong></span>
          <span className="contact-link-arrow" aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}
