import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clapperboard, TrainFront, Cloud, Code2, FileText, Trophy, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Projects.module.css';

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
  const [page, setPage] = useState(0);
  const visible = projects.slice(page * 2, page * 2 + 4);
  const changePage = (next: number) => { setPage(next); setActive(0); };
  const reduced = useReducedMotion();
  const column = active % 2;
  const row = Math.floor(active / 2);
  return <section id="work" className={styles.section} aria-labelledby="projects-heading">
    <span className="mono chapter-label">第02話 — THE CREATIONS</span>
    <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .45 }}>
      <h2 id="projects-heading" className={styles.heading}>Built with <span>curiosity.</span></h2>
      <p className={styles.subtitle}>Turning what-ifs into things that work.</p>
      <div className={styles.grid} style={{ gridTemplateColumns: [0,1].map(i => i === column ? 'minmax(0, 1.65fr)' : 'minmax(0, 1fr)').join(' '), gridTemplateRows: row === 0 ? '350px 220px' : '220px 350px' }} onPointerLeave={e => { if(e.pointerType === 'mouse' && !e.currentTarget.contains(document.activeElement)) setActive(0); }}>
        {visible.map((project, i) => {
          const Icon = project.icon;
          return <article key={project.name} tabIndex={0} className={styles.tile} data-active={active === i} aria-label={project.name + ' — demo concept'} style={{ backgroundColor: project.color }} onPointerEnter={e => { if(e.pointerType === 'mouse') setActive(i); }} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <span className={styles.art} aria-hidden="true"><Icon strokeWidth={1} /><span className={styles.orbit}/></span>
            <span className={styles.index}>{String(page*2+i+1).padStart(2,'0')}</span>
            <span className={styles.info}><strong>{project.name}</strong><span className={styles.details}><span><span className={styles.description}>{project.description}</span><span className={styles.category}>{project.category} · Demo concept</span><span className={styles.links}><button type="button" disabled title="Repository not published"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.8 2.06 3.28 1.47.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.7 10.7 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v2.58c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg> GitHub</button><button type="button" disabled title="Website not published"><ArrowUpRight size={15}/> Website</button></span></span></span></span>
          </article>;
        })}
      </div>
      <div className={styles.footer}><span>HOVER / TAP TO EXPLORE</span><span className={styles.pagination}><button type="button" aria-label="Previous projects" disabled={page===0} onClick={()=>changePage(0)}><ChevronLeft size={18}/></button><span>{page+1} / 2</span><button type="button" aria-label="Next projects" disabled={page===1} onClick={()=>changePage(1)}><ChevronRight size={18}/></button></span></div>
    </motion.div>
  </section>;
}
