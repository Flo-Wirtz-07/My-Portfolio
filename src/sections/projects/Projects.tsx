import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clapperboard, TrainFront, Cloud, Code2, FileText, Trophy, Github, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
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
            <span className={styles.info}><strong>{project.name}</strong><span className={styles.details}><span><span className={styles.description}>{project.description}</span><span className={styles.category}>{project.category} · Demo concept</span><span className={styles.links}><button type="button" disabled title="Repository not published"><Github size={15}/> GitHub</button><button type="button" disabled title="Website not published"><ArrowUpRight size={15}/> Website</button></span></span></span></span>
          </article>;
        })}
      </div>
      <div className={styles.footer}><span>HOVER / TAP TO EXPLORE</span><span className={styles.pagination}><button type="button" aria-label="Previous projects" disabled={page===0} onClick={()=>changePage(0)}><ChevronLeft size={18}/></button><span>{page+1} / 2</span><button type="button" aria-label="Next projects" disabled={page===1} onClick={()=>changePage(1)}><ChevronRight size={18}/></button></span></div>
    </motion.div>
  </section>;
}
