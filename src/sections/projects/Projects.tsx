import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clapperboard, TrainFront, Cloud, Code2, FileText, Trophy, ArrowUpRight } from 'lucide-react';
import { TechLogo, skills, brandStyle } from '../hero/TechLogo';
import styles from './Projects.module.css';

// Proposed stacks and preview artwork are illustrative until projects ship.
const stacks = [['Python','React','FFmpeg'],['React','Python','PostgreSQL'],['Azure','Python','React'],['TypeScript','React','Node.js'],['React','TypeScript','PDF'],['React','Node.js','PostgreSQL']];
const summaries = ['Automated football video creation from scripts and match data.','Alternative railway routes and ticket availability.','Cloud infrastructure health and observability.','Coding practice through quests and milestones.','Tailored résumés and streamlined export.','Tournament fixtures, results and league tables.'];
const projects = [
  { name: 'Football Video Studio', description: 'A local-first content creation studio designed to transform scripts, match statistics and visual assets into football videos and shorts. The goal is to automate repetitive editing while keeping creative control in the hands of the creator.', category: 'Content automation', icon: Clapperboard, color: '#315b46' },
  { name: 'Smart Rail', description: 'A railway discovery tool designed to find alternative boarding stations, split journeys and delay-aware connections when direct tickets are unavailable. It focuses on route discovery and availability rather than ticket booking.', category: 'Travel technology', icon: TrainFront, color: '#344f73' },
  { name: 'CloudLens', description: 'A unified dashboard concept for monitoring cloud resources, visualizing infrastructure health and identifying operational issues across environments.', category: 'Cloud engineering', icon: Cloud, color: '#465c76' },
  { name: 'DevQuest', description: 'A gamified learning platform concept that turns coding practice into structured quests, progression milestones and practical challenges.', category: 'Developer tools', icon: Code2, color: '#625477' },
  { name: 'ResumeKit', description: 'A résumé creation tool concept focused on tailored content, clean templates and streamlined export for different job applications.', category: 'Productivity', icon: FileText, color: '#78604c' },
  { name: 'Sunday League', description: 'A grassroots football management platform concept for organizing tournaments, scheduling fixtures, tracking results and maintaining league tables.', category: 'Sports technology', icon: Trophy, color: '#42665c' },
];

export default function Projects() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const column = active % 2;
  const row = Math.floor(active / 2);
  return <section id="work" className={styles.section} aria-labelledby="projects-heading">
    <span className="mono chapter-label">第02話 — THE CREATIONS</span>
    <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .45 }}>
      <h2 id="projects-heading" className={styles.heading}>Built with <span>curiosity.</span></h2>
      <p className={styles.subtitle}>Turning what-ifs into things that work.</p>
      <div className={styles.grid} style={{ gridTemplateColumns: [0,1].map(i => i === column ? 'minmax(0, 1.25fr)' : 'minmax(0, 1fr)').join(' '), gridTemplateRows: Array.from({ length: Math.ceil(projects.length / 2) }, (_, i) => i === row ? '430px' : '310px').join(' ') }} onPointerLeave={e => { if(e.pointerType === 'mouse' && !e.currentTarget.contains(document.activeElement)) setActive(0); }}>
        {projects.map((project, i) => {
          const Icon = project.icon;
          return <article key={project.name} tabIndex={0} className={styles.tile} data-active={active === i} aria-label={project.name + ' — demo concept'} style={{ color: "var(--color-text)" }} onPointerEnter={e => { if(e.pointerType === 'mouse') setActive(i); }} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <div className={styles.art} aria-hidden="true"><svg viewBox="0 0 320 160"><rect x="22" y="12" width="276" height="136" rx="7" fill="var(--color-background)" stroke="var(--color-border)"/><path d="M22 30H298" stroke="var(--color-border)"/>{[32,40,48].map(x=><circle key={x} cx={x} cy="21" r="2" fill="currentColor" opacity=".45"/>)}<rect x="34" y="42" width="86" height="94" rx="4" fill="currentColor" opacity=".06"/>{[52,65,78,91].map(y=><rect key={y} x="44" y={y} width="60" height="4" rx="2" fill="currentColor" opacity=".18"/>)}<rect x="130" y="42" width="156" height="66" rx="4" fill="currentColor" opacity=".08"/><Icon x={186} y={54} width={44} height={44} strokeWidth={1}/>{[130,184,238].map(x=><rect key={x} x={x} y="116" width="48" height="20" rx="3" fill="currentColor" opacity=".12"/>)}</svg><span className={styles.previewLabel}>CONCEPT PREVIEW</span></div>
            <span className={styles.index}>{String(i+1).padStart(2,'0')}</span>
            <span className={styles.info}><strong>{project.name}</strong><span className={styles.summary}>{summaries[i]}</span><span className={styles.tags}>{stacks[i].map(tech=>{ const brand = skills.find(s=>s.name===tech); return <span key={tech} style={brandStyle(brand?.color ?? (tech==='FFmpeg'?'#007808':tech==='PostgreSQL'?'#336791':'#D32F2F'))}>{brand ? <TechLogo logo={brand.logo}/> : tech==='FFmpeg' ? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 3H22L17 8H7V11H17L12 16H7V21H2Z"/></svg> : tech==='PostgreSQL' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5V19C4 23 20 23 20 19V5M4 12C4 16 20 16 20 12"/></svg> : <FileText aria-hidden="true"/>}<span>{tech}</span></span>; })}</span><span className={styles.details}><span><span className={styles.description}>{project.description}</span><span className={styles.category}>{project.category} · Demo concept</span></span></span><span className={styles.links}><button type="button" disabled title="Repository not published"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.8 2.06 3.28 1.47.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.7 10.7 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v2.58c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg> GitHub</button><button type="button" disabled title="Website not published"><ArrowUpRight size={15}/> Website</button></span></span>
          </article>;
        })}
      </div>
      <div className={styles.footer}><span>HOVER / TAP TO EXPLORE</span><span>{String(projects.length).padStart(2, '0')} / DEMO CONCEPTS</span></div>
    </motion.div>
  </section>;
}
