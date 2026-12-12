import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clapperboard, TrainFront, Cloud, Code2, FileText, Trophy } from 'lucide-react';
import styles from './Projects.module.css';

const projects = [
  { name: 'Football Video Studio', description: 'Turn scripts and match data into football stories.', category: 'Content automation', icon: Clapperboard, color: '#315b46' },
  { name: 'Smart Rail', description: 'Discover alternative railway routes and ticket availability.', category: 'Travel technology', icon: TrainFront, color: '#344f73' },
  { name: 'CloudLens', description: 'Make cloud infrastructure and operational health easier to understand.', category: 'Cloud engineering', icon: Cloud, color: '#465c76' },
  { name: 'DevQuest', description: 'Make learning to code feel like completing a quest.', category: 'Developer tools', icon: Code2, color: '#625477' },
  { name: 'ResumeKit', description: 'Build clear, tailored résumés with less friction.', category: 'Productivity', icon: FileText, color: '#78604c' },
  { name: 'Sunday League', description: 'Organize football tournaments, fixtures and standings.', category: 'Sports technology', icon: Trophy, color: '#42665c' },
];

export default function Projects() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const column = active % 3;
  const row = Math.floor(active / 3);
  return <section id="work" className={styles.section} aria-labelledby="projects-heading">
    <span className="mono chapter-label">第02話 — THE CREATIONS</span>
    <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .45 }}>
      <h2 id="projects-heading" className={styles.heading}>Built with <span>curiosity.</span></h2>
      <p className={styles.subtitle}>Turning what-ifs into things that work.</p>
      <div className={styles.grid} style={{ gridTemplateColumns: [0,1,2].map(i => i === column ? 'minmax(0, 2fr)' : 'minmax(0, 1fr)').join(' '), gridTemplateRows: row === 0 ? '240px 136px' : '136px 240px' }} onPointerLeave={e => { if(e.pointerType === 'mouse' && !e.currentTarget.contains(document.activeElement)) setActive(0); }}>
        {projects.map((project, i) => {
          const Icon = project.icon;
          return <button key={project.name} type="button" className={styles.tile} data-active={active === i} aria-pressed={active === i} aria-label={project.name + ' — demo concept'} style={{ backgroundColor: project.color }} onPointerEnter={e => { if(e.pointerType === 'mouse') setActive(i); }} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <span className={styles.art} aria-hidden="true"><Icon strokeWidth={1} /><span className={styles.orbit}/></span>
            <span className={styles.index}>{String(i+1).padStart(2,'0')}</span>
            <span className={styles.info}><strong>{project.name}</strong><span className={styles.details}><span><span className={styles.description}>{project.description}</span><span className={styles.category}>{project.category} · Demo concept</span></span></span></span>
          </button>;
        })}
      </div>
      <div className={styles.footer}><span>HOVER / TAP TO EXPLORE</span><span>06 / DEMO CONCEPTS</span></div>
    </motion.div>
  </section>;
}
