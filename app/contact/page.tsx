import { ContactForm } from '@/components/ContactForm';
import { ContactLinks } from '@/components/ContactLinks';

export default function ContactPage() {
  return (
    <main className="contact-page page-shell">
      <section className="page-hero">
        <p className="eyebrow">04 — Contact</p>
        <h1>
          Let&apos;s build something <em>meaningful.</em>
        </h1>
        <p className="page-intro">
          Whether you&apos;re looking for a Software Engineer, Full Stack Developer, UI/UX
          Designer, Graphic Designer, AI & Automation specialist, or someone who
          understands both technology and business, I&apos;d love to hear about your project.
        </p>
      </section>

      <section className="contact-layout section-space">
        <div>
          <p className="micro">Direct contact</p>
          <ContactLinks />
          <p className="contact-note">Choose the channel that works best for you. I usually respond fastest by email or WhatsApp.</p>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}
