import type { SimpleIcon } from 'simple-icons';
import {
  siReact,
  siAngular,
  siVuedotjs,
  siJavascript,
  siTypescript,
  siHtml5,
  siCss,
  siNodedotjs,
  siExpress,
  siPostgresql,
  siSupabase,
  siGit,
  siGithub,
  siPostman,
  siFigma,
  siClaude,
  siClaudecode,
  siCursor,
  siReplit,
  siN8n,
  siZapier,
  siMake,
  siMeta,
  siFacebook,
  siGooglemaps,
  siGooglesheets,
} from 'simple-icons';
import { toolGroups } from '@/data/tools';

const logos: Record<string, SimpleIcon> = {
  React: siReact,
  Angular: siAngular,
  'Vue.js': siVuedotjs,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  HTML5: siHtml5,
  CSS3: siCss,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Figma: siFigma,
  Claude: siClaude,
  'Claude Code': siClaudecode,
  Cursor: siCursor,
  Replit: siReplit,
  n8n: siN8n,
  Zapier: siZapier,
  Make: siMake,
  Meta: siMeta,
  Facebook: siFacebook,
  'Google Maps': siGooglemaps,
  'Google Sheets': siGooglesheets,
};

const fallbackLabels: Record<string, string> = {
  'VS Code': 'VS',
  'Azure DevOps': 'AZ',
  'Adobe Illustrator': 'AI',
  'Adobe Photoshop': 'PS',
  Canva: 'CV',
  OpenAI: 'OA',
  ChatGPT: 'GPT',
  Bolt: 'BL',
  'Monday.com': 'MO',
  GoHighLevel: 'GH',
  Buildium: 'BD',
  'Respond.io': 'RD',
  Base44: 'B4',
};

function ToolMark({ name }: { name: string }) {
  const icon = logos[name];
  if (!icon) {
    const label = fallbackLabels[name] ?? name.slice(0, 2).toUpperCase();
    return (
      <span className="tool-fallback" aria-hidden="true">
        {label}
      </span>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={icon.path} />
    </svg>
  );
}

export function ToolGrid() {
  return (
    <div className="tool-groups">
      {toolGroups.map((group) => (
        <section className="tool-group" key={group.group}>
          <h3>{group.group}</h3>
          <ul className="tool-grid">
            {group.tools.map((tool) => (
              <li key={tool} className="tool-item" title={tool} aria-label={tool}>
                <ToolMark name={tool} />
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
