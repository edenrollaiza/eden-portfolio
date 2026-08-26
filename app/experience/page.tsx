import { experience } from '@/data/experience';
import { ContactCta } from '@/components/ContactCta';

export default function ExperiencePage() {
  return <main>
    <section className="page-hero page-shell"><p className="eyebrow">02 — Experience</p><h1>Engineering depth.<br /><em>Multidisciplinary range.</em></h1><p className="page-intro">A career shaped by software delivery, design collaboration, automation, research, and digital business across international teams.</p></section>
    <section className="experience-page page-shell section-space">{experience.map((item, index) => <article className={item.company === 'Five Star Listings' ? 'experience-featured' : ''} key={`${item.company}-${item.role}`}>
      <div className="experience-number">{String(index + 1).padStart(2, '0')}</div>
      <div className="experience-company"><p className="micro">{item.date || item.type}</p>{item.company === 'Five Star Listings' && <span className="experience-badge">Featured full-stack engagement</span>}<h2>{item.company}</h2><h3>{item.role}</h3></div>
      <div className="experience-copy"><p>{item.summary}</p><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><strong>What I learned — {item.lesson}</strong></div>
    </article>)}</section>
    <ContactCta />
  </main>;
}
