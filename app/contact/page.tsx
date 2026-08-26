import { ContactForm } from '@/components/ContactForm';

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
          <a className="contact-email" href="mailto:edenrollaiza@gmail.com">
            edenrollaiza@gmail.com
          </a>
          <p className="micro">WhatsApp</p>
          <a
            className="contact-email"
            href="https://wa.me/63687210725"
            target="_blank"
            rel="noreferrer"
            aria-label="Message Eden on WhatsApp at +63 687 210 725"
          >
            +63 687 210 725
          </a>
          <a
            className="text-link"
            href="https://github.com/edenrollaiza"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub <span aria-hidden="true">→</span>
          </a>
          <p className="contact-note">
            LinkedIn can be added here once the profile URL is confirmed. Resume download
            will appear when the PDF is available.
          </p>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}
