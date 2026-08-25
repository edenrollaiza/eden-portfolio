import Image from 'next/image';
import Link from 'next/link';
import { ContactCta } from '@/components/ContactCta';

export default function AboutPage() {
  return <main>
    <section className="page-hero page-shell"><p className="eyebrow">01 — About</p><h1>More than code.<br /><em>A complete product perspective.</em></h1></section>
    <section className="about-detail page-shell section-space">
      <div className="about-photo about-photo-wide"><Image src="/images/eden-merlion.jpg" alt="Eden Rollaiza Doldol visiting the Merlion in Singapore" fill sizes="100vw" /></div>
      <div className="about-copy"><p className="lead">I&apos;m Eden Rollaiza Doldol, a Software Engineer and Full Stack Developer based in the Philippines.</p><p>My work lives where engineering meets design: building applications, shaping responsive interfaces, connecting systems through APIs, and designing workflows that make technology more useful.</p><p>I&apos;ve collaborated with clients and teams across the United States, United Kingdom, Singapore, and Australia. That international experience taught me to communicate clearly, adapt quickly, and design with context in mind.</p><p>I earned my Bachelor of Science in Computer Science from the University of the Cordilleras in 2024 and am currently pursuing a Master of Science in Computer Science at the Technological Institute of the Philippines – Manila.</p><blockquote>Great digital products are created when engineering, design, and problem-solving work together.</blockquote><Link className="button button-dark" href="/projects">View my work <span aria-hidden="true">→</span></Link></div>
    </section>
    <section className="values page-shell section-space"><p className="eyebrow">What guides the work</p><div>{[['Clarity','Make complex systems easier to understand.'],['Care','Build with attention to people, details, and maintainability.'],['Curiosity','Keep learning across disciplines and tools.'],['Ownership','See the product through, not just the assigned piece.']].map(([title, text], i) => <article key={title}><span>0{i+1}</span><h2>{title}.</h2><p>{text}</p></article>)}</div></section>
    <ContactCta />
  </main>;
}
