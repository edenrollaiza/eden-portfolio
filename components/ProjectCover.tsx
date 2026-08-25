import type { Project } from '@/data/projects';

export function ProjectCover({ project }: { project: Project }) {
  return (
    <div className={`project-cover cover-${project.accent}`} aria-label={`${project.title} editorial project cover`} role="img">
      <span className="cover-index">{project.id.slice(0, 2).toUpperCase()}</span>
      <span className="cover-orbit" aria-hidden="true" />
      <div><span>{project.categoryLabel}</span><strong>{project.title}</strong></div>
    </div>
  );
}
