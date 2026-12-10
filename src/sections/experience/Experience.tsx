import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { TechLogo, brandStyle } from '../hero/TechLogo';
import styles from './Experience.module.css';

// Compact professional stack, independent of the hero carousel.
const stack = [
  { name: 'Azure', logo: 'azure', color: '#0078D4' },
  { name: 'Docker', logo: 'docker', color: '#2496ED' },
  { name: 'Kubernetes', logo: 'kubernetes', color: '#326CE5' },
  { name: 'Azure DevOps', logo: 'devops', color: '#0078D7' },
  { name: 'Python', logo: 'python', color: '#3776AB' },
  { name: 'Linux', logo: 'linux', color: '#FCC624' },
] as const;

export default function Experience() {
  const [expanded, setExpanded] = useState(true);
  const reduced = useReducedMotion();
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-heading">
      <span className="mono chapter-label">第02話 — THE JOURNEY</span>
      <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .45 }}>
        <h2 id="experience-heading" className={styles.heading}>Engineering <span>in action.</span></h2>
        <p className={styles.subtitle}>The work behind the craft.</p>
        <article className={styles.record}>
          <div className={styles.companyRow}>
            <img className={styles.companyMark} src={`${import.meta.env.BASE_URL}assets/companies/fidelity-international.webp`} alt="" />
            <div className={styles.company}>
              <div className={styles.companyTitle}><h3>Fidelity International</h3><span className={styles.status}><i />Working</span></div>
              <p>Cloud Platform Engineer</p>
            </div>
            <div className={styles.dates}><span>Aug 2024 — Present</span><small>Gurugram, India</small></div>
          </div>
          <div className={styles.promotion}><span>L1 · Aug 2024</span><ArrowRight size={14} aria-hidden="true"/><strong>L2 · Oct 2026</strong></div>
          <button type="button" className={styles.toggle} aria-expanded={expanded} aria-controls="experience-details" onClick={() => setExpanded(v => !v)}>
            <span>RESPONSIBILITIES &amp; CONTRIBUTIONS</span><ChevronDown size={16} className={expanded ? styles.rotated : ''}/>
          </button>
          <div id="experience-details">
            <AnimatePresence initial={false}>
              {expanded && <motion.div key="details" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .32 }} className={styles.details}>
                <p>Engineering reliable cloud platforms with Microsoft Azure, exploring automation and infrastructure at scale, and contributing to software and AI initiatives through InnerSource.</p>
                <h4 className={styles.techHeading}>TECHNOLOGIES I WORKED WITH</h4>
                <ul className={styles.stack}>
                  {stack.map(tech => <li key={tech.logo} style={brandStyle(tech.color)}>
                    {tech.logo === 'kubernetes' ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M12 1 21 5.5 23 15 17 22H7L1 15 3 5.5Z"/><g stroke="var(--color-background)" strokeWidth="1.5"><circle cx="12" cy="12" r="4"/>{Array.from({length:7},(_,i)=><path key={i} d="M12 4V10" transform={`rotate(${i*360/7} 12 12)`}/>)}</g></svg> : tech.logo === 'devops' ? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 8 7 3V7L17 3V1L23 5V19L17 23V18L7 16V20L2 15ZM7 9V14L17 17V6Z" fillRule="evenodd"/></svg> : <TechLogo logo={tech.logo}/>}
                    <span>{tech.name}</span>
                  </li>)}
                </ul>
              </motion.div>}
            </AnimatePresence>
          </div>
        </article>
      </motion.div>
    </section>
  );
}
