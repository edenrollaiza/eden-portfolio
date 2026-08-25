'use client';

import { useState } from 'react';
import Link from 'next/link';
import { categoryLabels, projects, type ProjectCategory } from '@/data/projects';
import { ProjectCover } from './ProjectCover';

type Filter = 'all' | ProjectCategory;

export function ProjectList() {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {(Object.keys(categoryLabels) as Filter[]).map((key) => (
          <button key={key} className={filter === key ? 'active' : ''} onClick={() => setFilter(key)} aria-pressed={filter === key}>{categoryLabels[key]}</button>
        ))}
      </div>
      <div className="projects-editorial" aria-live="polite">
        {visible.length ? visible.map((project, index) => (
          <article className={`project-list-item project-order-${index % 4}`} key={project.id}>
            <Link href={`/projects/${project.slug}`}><ProjectCover project={project} /></Link>
            <div className="project-list-copy">
              <p className="micro">{String(index + 1).padStart(2, '0')} — {project.categoryLabel}</p>
              <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
              <p>{project.description}</p>
              <div className="tech-row">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <Link className="text-link" href={`/projects/${project.slug}`}>View project <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        )) : <p className="empty-state">Case studies in this category are being documented from verified work.</p>}
      </div>
    </>
  );
}
