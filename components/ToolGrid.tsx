import type { SimpleIcon } from 'simple-icons';
import {
  siReact, siAngular, siVuedotjs, siJavascript, siTypescript, siHtml5, siCss,
  siNodedotjs, siExpress, siPostgresql, siSupabase, siGit, siGithub, siPostman,
  siFigma, siAnthropic, siCursor, siReplit, siN8n, siZapier, siMake, siMeta,
  siFacebook, siGooglemaps, siGooglesheets,
} from 'simple-icons';
import { toolGroups } from '@/data/tools';

const logos: Record<string, SimpleIcon> = {
  React: siReact, Angular: siAngular, 'Vue.js': siVuedotjs, JavaScript: siJavascript,
  TypeScript: siTypescript, HTML5: siHtml5, CSS3: siCss, 'Node.js': siNodedotjs,
  'Express.js': siExpress, PostgreSQL: siPostgresql, Supabase: siSupabase, Git: siGit,
  GitHub: siGithub, Postman: siPostman, Figma: siFigma, Claude: siAnthropic,
  Cursor: siCursor, Replit: siReplit, n8n: siN8n, Zapier: siZapier, Make: siMake,
  Meta: siMeta, Facebook: siFacebook, 'Google Maps': siGooglemaps, 'Google Sheets': siGooglesheets,
};

function ToolMark({ name }: { name: string }) {
  const icon = logos[name];
  if (!icon) return <span className="tool-fallback" aria-hidden="true">{name.slice(0, 2).toUpperCase()}</span>;
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon.path} /></svg>;
}

export function ToolGrid() {
  return (
    <div className="tool-groups">
      {toolGroups.map((group) => (
        <section className="tool-group" key={group.group}>
          <h3>{group.group}</h3>
          <ul>{group.tools.map((tool) => <li key={tool} title={tool}><ToolMark name={tool} /><span>{tool}</span></li>)}</ul>
        </section>
      ))}
    </div>
  );
}
