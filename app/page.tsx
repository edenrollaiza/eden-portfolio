import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { experience } from '@/data/experience';
import { education } from '@/data/education';
import { ProjectCover } from '@/components/ProjectCover';
import { ToolGrid } from '@/components/ToolGrid';
import { ContactCta } from '@/components/ContactCta';

const expertise = [
  ['01', 'Software Engineering', 'Application development, enterprise applications, API integration, testing, debugging, Agile delivery, version control, and code review.'],
  ['02', 'Full Stack Development', 'Responsive frontends, server-side development, REST APIs, SQL, PostgreSQL, Supabase, and connected product experiences.'],
  ['03', 'UI/UX Design', 'Figma, wireframes, prototypes, design systems, responsive UI, accessibility, WCAG, and developer handoff.'],
  ['04', 'Graphic Design', 'Branding, marketing and social graphics, promotional assets, web graphics, and presentation design.'],
  ['05', 'AI & Automation', 'LLM integration, n8n, Zapier, Make, CRM systems, APIs, and scalable workflow automation.'],
  ['06', 'Digital Marketing', 'Meta Ads, lead generation, conversion analysis, campaign optimization, and performance reporting.'],
];

const lessons = [
  ['Software Engineering', 'Structure.'],
  ['Full Stack Development', 'Ownership.'],
  ['UI/UX', 'Empathy.'],
  ['Graphic Design', 'Communication.'],
  ['AI & Automation', 'Efficiency.'],
  ['Digital Marketing', 'Growth.'],
  ['International Work', 'Adaptability.'],
];

export default function Home() {
  return (
    <main>
      <section className="hero hero-fullbleed">
        <div className="hero-media">
          <Image
            src="/images/eden-merlion.jpg"
            alt="Eden Rollaiza Doldol visiting the Merlion in Singapore"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="page-shell hero-content">
          <div className="hero-copy reveal">
            <p className="eyebrow light">Software Engineer · Full Stack Developer</p>
            <p className="hero-name">Eden Rollaiza Doldol</p>
            <h1>
              Building digital products where <em>engineering</em> meets design.
            </h1>
            <p className="hero-lede">
              I build modern web applications, design meaningful digital experiences, create AI-powered workflows, and help businesses use technology to solve real problems.
            </p>
            <div className="button-row hero-actions">
              <Link className="button button-dark" href="/about">
                About me <span aria-hidden="true">→</span>
              </Link>
              <Link className="button button-light" href="/contact">
                Contact <span aria-hidden="true">→</span>
              </Link>
            </div>
            <dl className="hero-meta">
              <div>
                <dt>Based in</dt>
                <dd>Philippines</dd>
              </div>
              <div>
                <dt>Working across</dt>
                <dd>US · UK · SG · AU</dd>
              </div>
              <div>
                <dt>Practice</dt>
                <dd>Software Engineering</dd>
              </div>
              <div>
                <dt>Build</dt>
                <dd>Full Stack Development</dd>
              </div>
              <div>
                <dt>Currently</dt>
                <dd>MS Computer Science</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="statement page-shell section-space">
        <p className="eyebrow">A complete-product mindset</p>
        <h2>I don&apos;t just build websites.</h2>
        <p>
          I think about the complete digital product — how it works, how users experience it, how it scales, how the interface communicates, and how technology supports the business behind it.
        </p>
      </section>

      <section className="snapshot dark-section section-space">
        <div className="page-shell">
          <p className="eyebrow light">Professional snapshot</p>
          <div className="snapshot-grid">
            <strong>Engineering-led.</strong>
            <strong>Design-aware.</strong>
            <strong>Business-minded.</strong>
            <p>
              Multidisciplinary experience across software development, interface design, AI automation, API integration, and digital growth.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="about-preview page-shell section-space">
        <div>
          <p className="eyebrow">01 — About</p>
          <h2>More Than Code.</h2>
        </div>
        <div className="about-body">
          <p>
            I&apos;m Eden Rollaiza Doldol, a Software Engineer and Full Stack Developer with a multidisciplinary background in technology, design, automation, and digital business.
          </p>
          <p>
            My experience spans full-stack development, frontend and backend engineering, UI/UX, graphic design, AI automation, API integration, and digital marketing for clients and teams across the United States, United Kingdom, Singapore, and Australia.
          </p>
          <blockquote>Great digital products are created when engineering, design, and problem-solving work together.</blockquote>
          <Link className="text-link" href="/about">
            More about me <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="expertise section-space" id="expertise">
        <div className="page-shell">
          <div className="section-heading">
            <p className="eyebrow">02 — Expertise</p>
            <h2>What I Do.</h2>
          </div>
          <div className="expertise-list">
            {expertise.map(([number, title, copy]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="featured page-shell section-space">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">03 — Selected work</p>
            <h2>Featured Projects.</h2>
          </div>
          <Link className="text-link" href="/projects">
            View all projects <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="featured-grid">
          {projects.filter((project) => project.featured).map((project, index) => (
            <article key={project.id} className={`featured-card featured-${index + 1}`}>
              <Link href={`/projects/${project.slug}`}>
                <ProjectCover project={project} />
              </Link>
              <div className="project-meta">
                <span>{project.categoryLabel}</span>
                <span>{project.role}</span>
              </div>
              <h3>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <p>{project.description}</p>
              <Link className="text-link" href={`/projects/${project.slug}`}>
                View project <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-preview dark-section section-space">
        <div className="page-shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow light">04 — Experience</p>
              <h2>Work that shaped how I build.</h2>
            </div>
            <Link className="text-link light-link" href="/experience">
              Full experience <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="experience-list">
            {experience.slice(0, 4).map((item, index) => (
              <article key={item.company}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.company}</h3>
                  <p>{item.role}</p>
                </div>
                <p>{item.date || item.type}</p>
                <strong>{item.lesson}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lessons section-space">
        <div className="page-shell">
          <p className="eyebrow">What experience taught me</p>
          <div className="lesson-grid">
            {lessons.map(([field, lesson]) => (
              <div key={field}>
                <span>{field}</span>
                <strong>{lesson}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="toolkit" className="toolkit page-shell section-space">
        <div className="section-heading">
          <p className="eyebrow">05 — Digital toolkit</p>
          <h2>Tools are only useful when they move the work forward.</h2>
        </div>
        <ToolGrid />
      </section>

      <section className="international section-space">
        <div className="page-shell international-grid">
          <div>
            <p className="eyebrow">Global collaboration</p>
            <h2>
              International work.
              <br />
              Local perspective.
            </h2>
          </div>
          <div className="region-list">
            <span>United States</span>
            <span>United Kingdom</span>
            <span>Singapore</span>
            <span>Australia</span>
          </div>
          <p>
            Working across markets has strengthened how I communicate, adapt, document decisions, and build for different audiences.
          </p>
        </div>
      </section>

      <section id="education" className="education page-shell section-space">
        <div className="section-heading">
          <p className="eyebrow">06 — Education</p>
          <h2>Always learning.</h2>
        </div>
        <div className="education-layout">
          <Link
            className="education-visual image-reveal"
            href="/about"
            aria-label="Read more about my background"
          >
            <Image
              src="/images/eden-graduation-portrait.jpg"
              alt="Eden Rollaiza Doldol in graduation attire"
              fill
              sizes="(max-width: 900px) 92vw, 38vw"
            />
            <span className="education-visual-chip">Graduation portrait</span>
            <strong>Open background</strong>
          </Link>
          <div className="education-copy">
            <p className="education-intro">
              My education gives me the foundation for building thoughtful, usable, and
              technically solid work.
            </p>
            <div className="education-list">
              {education.map((item) => (
                <article key={item.degree}>
                  <p className="micro">{item.date}</p>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                  <span>{item.note}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="build-process dark-section section-space">
        <div className="page-shell">
          <p className="eyebrow light">How I build</p>
          <div className="process-grid">
            {['Understand', 'Shape', 'Build', 'Refine'].map((step, index) => (
              <div key={step}>
                <span>0{index + 1}</span>
                <h3>{step}.</h3>
                <p>{[
                  'Start with the people, goals, constraints, and real business need.',
                  'Turn ambiguity into structure, flows, priorities, and a clear product direction.',
                  'Create maintainable systems with careful engineering and thoughtful interfaces.',
                  'Test, learn, document, and improve what matters.',
                ][index]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="currently page-shell section-space">
        <div className="currently-copy">
          <p className="eyebrow">Currently</p>
          <h2>Growing the craft.</h2>
          <p>
            Pursuing a Master of Science in Computer Science while deepening my work across full-stack engineering, AI-assisted development, workflow automation, and accessible digital product design.
          </p>
        </div>
        <div className="currently-visual image-reveal">
          <Image
            src="/images/eden-travel.jpg"
            alt="Eden Rollaiza Doldol seated in a garden beside a panda display"
            fill
            sizes="(max-width: 800px) 92vw, 42vw"
          />
        </div>
      </section>

      <ContactCta />
    </main>
  );
}
