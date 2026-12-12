import { useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clapperboard, TrainFront, Cloud, Code2, FileText, Trophy, ArrowUpRight } from 'lucide-react';
import { TechLogo, skills, brandStyle } from '../hero/TechLogo';
import IconAction, { GitHubIcon } from '../../components/ui/IconAction';
import BehindBuild from './BehindBuild';
import styles from './Projects.module.css';

// Proposed stacks and preview artwork are illustrative until projects ship.
const stacks = [['Python','React','FFmpeg'],['React','Python','PostgreSQL'],['Azure','Python','React'],['TypeScript','React','Node.js'],['React','TypeScript','PDF'],['React','Node.js','PostgreSQL']];
const summaries = ['Automated football video creation from scripts and match data.','Alternative railway routes and ticket availability.','Cloud infrastructure health and observability.','Coding practice through quests and milestones.','Tailored résumés and streamlined export.','Tournament fixtures, results and league tables.'];
const features = [
 ['Script-to-video pipeline','Automated scene generation','Local media rendering'],
 ['Alternative boarding stations','Split journey optimization','Delay-aware connections'],
 ['Cloud resource monitoring','Infrastructure health metrics','Operational alerts'],
 ['Structured coding quests','Progress milestones','Practical challenges'],
 ['Tailored résumé content','Reusable document templates','PDF export'],
 ['Tournament management','Fixture scheduling','Live standings from results'],
];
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
  const [opened, setOpened] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return <section id="work" className={styles.section} aria-labelledby="projects-heading">
    <span className="mono chapter-label">第02話 — THE CREATIONS</span>
    <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .45 }}>
      <h2 id="projects-heading" className={styles.heading}>Built with <span>curiosity.</span></h2>
      <p className={styles.subtitle}>Some ideas refused to stay ideas.</p>
      <div className={styles.grid} data-focus={active} onPointerLeave={e => { if(e.pointerType === 'mouse' && !e.currentTarget.contains(document.activeElement)) setActive(0); }}>
        {[0, 1, 2].map(group => <div key={group} className={styles.pair} data-side={Math.floor(active / 2) === group ? active % 2 : -1}>{projects.map((project, i) => {
          if (Math.floor(i / 2) !== group) return null;
          return <article data-slot={i} key={project.name} tabIndex={0} className={styles.tile} data-active={active === i} aria-label={project.name + ' — demo concept'} style={{ color: "var(--color-text)" }} onPointerEnter={e => { if(e.pointerType === 'mouse') setActive(i); }} onFocus={e => { if(e.currentTarget.matches(':focus-visible')) setActive(i); }} onClick={() => setActive(i)}>
            <div className={styles.art} style={{ '--ink': project.color } as CSSProperties} aria-hidden="true"><svg viewBox="0 0 320 190" fill="none" stroke="currentColor" strokeWidth="1.4">
<rect x="20" y="24" width="280" height="142" rx="9" fill="var(--color-background)" strokeOpacity=".35"/>
<path d="M20 43H300" strokeOpacity=".3"/>{[30,39,48].map(x=><circle key={x} cx={x} cy="34" r="2" fill="currentColor" stroke="none"/>)}
{i===0 ? <><rect x="32" y="54" width="172" height="77" rx="4" fill="currentColor" fillOpacity=".12"/><path d="M118 54V131M43 70H64V115H43M193 70H172V115H193"/><circle cx="118" cy="92" r="19"/><path d="M113 84L127 92L113 100Z" fill="currentColor"/>{[58,75,92,109].map(y=><rect key={y} x="216" y={y} width="70" height="9" rx="2" fill="currentColor" fillOpacity=".12"/>)}{[0,1,2,3,4].map(k=><rect key={k} x={32+k*52} y="140" width="46" height="14" rx="2" fill="currentColor" fillOpacity={.1+k*.07}/>)}</> : i===1 ? <><path d="M42 130L100 67L160 110L222 65L278 100M42 130L140 145L222 65" strokeWidth="2.5"/>{[[42,130],[100,67],[160,110],[222,65],[278,100],[140,145]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="var(--color-background)"/>)}<text x="34" y="151" fontSize="8" fill="currentColor" stroke="none">DEL</text><text x="265" y="118" fontSize="8" fill="currentColor" stroke="none">BBS</text></> : i===2 ? <>{[0,1,2].map(k=><g key={k}><rect x={32+k*87} y="55" width="78" height="31" rx="4" fill="currentColor" fillOpacity=".08"/><text x={40+k*87} y="73" fontSize="10" fill="currentColor" stroke="none">{['RESOURCES','HEALTH','ALERTS'][k]}</text></g>)}<path d="M35 145L65 120L90 130L120 104L150 119L180 99L210 112L245 91L285 103" strokeWidth="2.5"/></> : i===3 ? <>{[0,1,2].map(k=><g key={k}><rect x="42" y={55+k*33} width="236" height="25" rx="5" fill="currentColor" fillOpacity=".08"/><rect x="52" y={62+k*33} width="11" height="11" rx="2"/><path d={`M75 ${68+k*33}H${210-k*20}`} strokeWidth="3" strokeOpacity=".55"/></g>)}</> : i===4 ? <><rect x="105" y="51" width="110" height="105" rx="3"/><circle cx="123" cy="69" r="8" fill="currentColor" fillOpacity=".15"/><path d="M139 65H200M139 73H184"/>{[90,103,116,129,142].map(y=><path key={y} d={`M117 ${y}H202`} strokeOpacity=".45"/>)}</> : <><rect x="42" y="54" width="236" height="98" rx="5" fill="currentColor" fillOpacity=".1"/><path d="M160 54V152M42 78H80V128H42M278 78H240V128H278"/><circle cx="160" cy="103" r="23"/>{[[95,75],[120,130],[190,78],[220,120]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}</>}
<g className={styles.liveArt} stroke="var(--color-accent)" fill="none" strokeWidth="2">
{i===0 ? <><path className={styles.playhead} d="M34 136V158"/>{[58,75,92,109].map((y,k)=><rect key={y} className={styles.signal} style={{animationDelay:k*.18+'s'}} x="216" y={y} width="70" height="9" rx="2" fill="var(--color-accent)" stroke="none"/>)}</> : i===1 ? <path className={styles.trace} pathLength="1" d="M42 130L140 145L222 65L278 100"/> : i===2 ? <><path className={styles.trace} pathLength="1" d="M35 145L65 120L90 130L120 104L150 119L180 99L210 112L245 91L285 103"/>{[0,1,2].map(k=><circle key={k} className={styles.signal} style={{animationDelay:k*.2+'s'}} cx={100+k*87} cy="62" r="3" fill="var(--color-accent)" stroke="none"/>)}</> : i===3 ? <>{[0,1,2].map(k=><path key={k} className={styles.trace} style={{animationDelay:k*.3+'s'}} pathLength="1" d={`M54 ${67+k*33}l3 3 6 -7`}/>)}</> : i===4 ? <><path className={styles.scanline} d="M110 57H210"/>{[90,103,116,129,142].map((y,k)=><path key={y} className={styles.trace} style={{animationDelay:k*.15+'s'}} pathLength="1" d={`M117 ${y}H202`}/>)}</> : <><path className={styles.trace} pathLength="1" strokeDasharray="4 4" d="M95 75L120 130L190 78L220 120"/><circle className={styles.ball} cx="95" cy="75" r="4" fill="var(--color-accent)" stroke="none"/></>}
</g></svg><span className={styles.kanji}>{['映像','旅','雲','冒険','創造','蹴球'][i]}</span><span className={styles.previewLabel}>CONCEPT STUDY</span></div>
            <span className={styles.index}>{String(i+1).padStart(2,'0')}</span>
            <span className={styles.info}><strong>{project.name}</strong><span className={styles.category}>{project.category} · Concept</span><span className={styles.summary}>{summaries[i]}</span><span className={styles.tags}>{stacks[i].map(tech=>{ const brand = skills.find(s=>s.name===tech); return <span key={tech} style={brandStyle(brand?.color ?? (tech==='FFmpeg'?'#007808':tech==='PostgreSQL'?'#336791':'#D32F2F'))}>{brand ? <TechLogo logo={brand.logo}/> : tech==='FFmpeg' ? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 3H22L17 8H7V11H17L12 16H7V21H2Z"/></svg> : tech==='PostgreSQL' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5V19C4 23 20 23 20 19V5M4 12C4 16 20 16 20 12"/></svg> : <FileText aria-hidden="true"/>}<span>{tech}</span></span>; })}</span><div className={styles.projectContext}><motion.div key={active === i ? 'overview' : 'features'} initial={reduced ? false : {opacity:0,y:4}} animate={{opacity:1,y:0}} transition={{duration:reduced ? 0 : .25}}><span className={styles.contextLabel}>{active === i ? 'PROJECT OVERVIEW' : 'KEY FEATURES'}</span>{active === i ? <p className={styles.description}>{project.description}</p> : <ul className={styles.featureList}>{features[i].map(feature=><li key={feature}>{feature}</li>)}</ul>}</motion.div></div><span className={styles.links}><IconAction label="GitHub" icon={<GitHubIcon/>} unavailable/><IconAction label="Website" icon={<ArrowUpRight/>} unavailable/><IconAction label="System Design" icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="8" y="2" width="8" height="6" rx="1"/><path d="M12 8V12M5 16V12H19V16"/><rect x="1" y="16" width="8" height="6" rx="1"/><rect x="15" y="16" width="8" height="6" rx="1"/></svg>} showLabel onClick={()=>setOpened(i)}/></span></span>
          </article>;
        })}</div>)}
      </div>
      <div className={styles.footer}><span>HOVER / TAP TO EXPLORE</span><span>{String(projects.length).padStart(2, '0')} / DEMO CONCEPTS</span></div><div className={styles.closing}><span>まだ途中</span><p>Always a work in progress.</p></div>
    </motion.div>
    {opened !== null && <BehindBuild key={opened} index={opened} name={projects[opened].name} description={projects[opened].description} preview={<div className={styles.productPreview}>{summaries[opened]}</div>} onClose={()=>setOpened(null)}/>}
  </section>;
}
