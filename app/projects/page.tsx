import { ProjectList } from '@/components/ProjectList';
import { ContactCta } from '@/components/ContactCta';

export default function ProjectsPage() {
  return <main>
    <section className="page-hero page-shell"><p className="eyebrow">03 — Projects</p><h1>Selected work.<br /><em>Built with intent.</em></h1><p className="page-intro">Real projects across software development, with additional design, automation, and marketing case studies added only when their details are verified.</p></section>
    <section className="projects-page page-shell section-space"><ProjectList /></section>
    <ContactCta />
  </main>;
}
