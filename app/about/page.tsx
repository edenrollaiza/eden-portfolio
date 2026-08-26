import Image from 'next/image';
import Link from 'next/link';
import { ContactCta } from '@/components/ContactCta';

export default function AboutPage() {
  return <main>
    <section className="page-hero page-shell"><p className="eyebrow">01 — About</p><h1>More than code.<br /><em>A complete product perspective.</em></h1></section>
    <section className="about-detail page-shell section-space">
      <div className="about-photo about-photo-wide"><Image src="/images/eden-merlion.jpg" alt="Eden Rollaiza Doldol visiting the Merlion in Singapore" fill sizes="100vw" /></div>
      <div className="about-copy about-bento">
        <div className="about-lead-card"><p className="micro">Profile / 01</p><p className="lead">I&apos;m Eden Rollaiza Doldol, a Software Engineer and Full Stack Developer based in the Philippines.</p><p>My work lives where engineering meets design: building applications, shaping responsive interfaces, connecting systems through APIs, and designing workflows that make technology more useful.</p></div>
        <div className="about-signal-card"><span className="signal-dot" /><p className="micro">Working principle</p><blockquote>Great digital products happen when engineering, design, and problem-solving work as one system.</blockquote></div>
        <div className="about-context-card"><p className="micro">Global context</p><h2>Four markets.<br /><em>One adaptable practice.</em></h2><p>I&apos;ve collaborated with clients and teams across the United States, United Kingdom, Singapore, and Australia—strengthening how I communicate, document, and design for different audiences.</p></div>
        <div className="about-education-card"><p className="micro">Education</p><h3>BS Computer Science · 2024</h3><p>University of the Cordilleras</p><h3>MS Computer Science · In progress</h3><p>Technological Institute of the Philippines – Manila</p></div>
        <Link className="button button-dark" href="/projects">Explore my work <span aria-hidden="true">→</span></Link>
      </div>
    </section>
    <section className="about-tech-band section-space"><div className="page-shell"><p className="eyebrow light">Built across disciplines</p><div>{['Engineering systems','Responsive product UI','API-connected workflows','AI-assisted delivery'].map((item, index)=><article key={item}><span>0{index + 1}</span><h3>{item}</h3></article>)}</div></div></section>
    <section className="values page-shell section-space"><p className="eyebrow">What guides the work</p><div>{[['Clarity','Make complex systems easier to understand.'],['Care','Build with attention to people, details, and maintainability.'],['Curiosity','Keep learning across disciplines and tools.'],['Ownership','See the product through, not just the assigned piece.']].map(([title, text], i) => <article key={title}><span>0{i+1}</span><h2>{title}.</h2><p>{text}</p></article>)}</div></section>
    <ContactCta />
  </main>;
}
