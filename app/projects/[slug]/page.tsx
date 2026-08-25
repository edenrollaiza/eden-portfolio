import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactCta } from '@/components/ContactCta';
import { ProjectCover } from '@/components/ProjectCover';
import { getProject, projects } from '@/data/projects';

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export default async function ProjectDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const sections = [
    ['01 — Overview', project.longDescription || project.description],
    ['02 — Challenge', project.challenge], ['03 — My Role', project.role], ['04 — Process', project.process],
    ['05 — Solution', project.solution], ['06 — Outcome', project.outcome], ['07 — What I Learned', project.lessons],
  ].filter((item): item is [string, string] => Boolean(item[1]));
  return <main>
    <section className="project-detail-hero page-shell"><Link className="back-link" href="/projects">← All projects</Link><p className="eyebrow">{project.categoryLabel}</p><h1>{project.title}</h1><p className="page-intro">{project.description}</p><div className="project-actions">{project.liveUrl && <a className="button button-dark" href={project.liveUrl} target="_blank" rel="noreferrer">View live site →</a>}{project.githubUrl && <a className="button button-light" href={project.githubUrl} target="_blank" rel="noreferrer">View code →</a>}</div></section>
    <section className="project-detail-cover page-shell"><ProjectCover project={project} /></section>
    <section className="case-study page-shell section-space"><aside><p className="micro">Project information</p><dl><div><dt>Role</dt><dd>{project.role}</dd></div>{project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}<div><dt>Category</dt><dd>{project.categoryLabel}</dd></div></dl>{project.technologies.length > 0 && <div className="tech-row">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>}</aside><div>{sections.map(([heading, copy]) => <article key={heading}><p className="eyebrow">{heading}</p><p>{copy}</p></article>)}</div></section>
    <section className="verification-note page-shell"><p>This case study intentionally shows only verified information. Screenshots, outcomes, and deeper process notes can be added later without changing the site structure.</p></section>
    <ContactCta />
  </main>;
}
