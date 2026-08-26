import Image from 'next/image';
import type { Project } from '@/data/projects';

export function ProjectCover({ project }: { project: Project }) {
  return (
    <div className={`project-cover cover-${project.accent}`} aria-label={`${project.title} project interface preview`} role="img">
      {project.visualBoard && <Image src={project.visualBoard} alt="" fill sizes="(max-width: 850px) 92vw, 55vw" />}
      <span className="cover-shade" aria-hidden="true" />
      <span className="cover-index">{project.id.slice(0, 2).toUpperCase()}</span>
      <span className="cover-orbit" aria-hidden="true" />
      <div><span>{project.categoryLabel}</span><strong>{project.title}</strong></div>
    </div>
  );
}
