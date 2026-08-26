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

const toolUrls: Record<string, string> = {
  React: 'https://react.dev',
  Angular: 'https://angular.dev',
  'Vue.js': 'https://vuejs.org',
  JavaScript: 'https://developer.mozilla.org/docs/Web/JavaScript',
  TypeScript: 'https://www.typescriptlang.org',
  HTML5: 'https://developer.mozilla.org/docs/Web/HTML',
  CSS3: 'https://developer.mozilla.org/docs/Web/CSS',
  'Node.js': 'https://nodejs.org',
  'Express.js': 'https://expressjs.com',
  PostgreSQL: 'https://www.postgresql.org',
  Supabase: 'https://supabase.com',
  Git: 'https://git-scm.com',
  GitHub: 'https://github.com',
  Postman: 'https://www.postman.com',
  'VS Code': 'https://code.visualstudio.com',
  'Azure DevOps': 'https://azure.microsoft.com/products/devops',
  Figma: 'https://www.figma.com',
  'Adobe Illustrator': 'https://www.adobe.com/products/illustrator.html',
  'Adobe Photoshop': 'https://www.adobe.com/products/photoshop.html',
  Canva: 'https://www.canva.com',
  OpenAI: 'https://openai.com',
  ChatGPT: 'https://chatgpt.com',
  Claude: 'https://claude.ai',
  'Claude Code': 'https://www.claude.com/product/claude-code',
  Cursor: 'https://www.cursor.com',
  Bolt: 'https://bolt.new',
  Replit: 'https://replit.com',
  Base44: 'https://base44.com',
  n8n: 'https://n8n.io',
  Zapier: 'https://zapier.com',
  Make: 'https://www.make.com',
  'Respond.io': 'https://respond.io',
  'Monday.com': 'https://monday.com',
  GoHighLevel: 'https://www.gohighlevel.com',
  Buildium: 'https://www.buildium.com',
  Meta: 'https://www.meta.com',
  Facebook: 'https://www.facebook.com',
  'Google Maps': 'https://maps.google.com',
  'Google Sheets': 'https://sheets.google.com',
};

const logoImages: Record<string, string> = {
  'VS Code': 'https://api.iconify.design/logos:visual-studio-code.svg',
  'Azure DevOps': 'https://api.iconify.design/devicon:azuredevops.svg',
  'Adobe Illustrator': 'https://api.iconify.design/logos:adobe-illustrator.svg',
  'Adobe Photoshop': 'https://api.iconify.design/logos:adobe-photoshop.svg',
  Canva: 'https://www.canva.com/favicon.ico',
  OpenAI: 'https://api.iconify.design/logos:openai-icon.svg',
  ChatGPT: 'https://api.iconify.design/logos:openai-icon.svg',
  'Monday.com': 'https://api.iconify.design/logos:monday-icon.svg',
};

const fallbackColors: Record<string, string> = {
  Bolt: '#111111',
  'GoHighLevel': '#5f46e8',
  Buildium: '#00a878',
  'Respond.io': '#2563eb',
  Base44: '#6d5dfc',
};

function ToolMark({ name }: { name: string }) {
  const icon = logos[name];
  const image = logoImages[name];

  if (image) {
    // Brand SVGs come from Iconify so their official multicolor artwork stays intact.
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="tool-logo-image" src={image} alt="" aria-hidden="true" />;
  }

  if (!icon) {
    const label = fallbackLabels[name] ?? name.slice(0, 2).toUpperCase();
    return (
      <span
        className="tool-fallback"
        style={{ backgroundColor: fallbackColors[name] ?? '#56606c' }}
        aria-hidden="true"
      >
        {label}
      </span>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" style={{ color: `#${icon.hex}` }}>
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
              <li key={tool} className="tool-item">
                <a
                  className="tool-link"
                  href={toolUrls[tool]}
                  target="_blank"
                  rel="noreferrer"
                  title={`Open ${tool} website`}
                  aria-label={`Open ${tool} website in a new tab`}
                >
                  <ToolMark name={tool} />
                  <span className="tool-name">{tool}</span>
                  <span className="tool-open" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
