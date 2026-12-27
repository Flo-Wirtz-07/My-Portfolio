import { useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clapperboard, TrainFront, Cloud, Code2, FileText, Trophy } from 'lucide-react';
import { TechLogo, skills, brandStyle } from '../hero/TechLogo';
import IconAction from '../../components/ui/IconAction';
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

function ArchiveArt({ index }: { index: number }) {
  const palettes = [['#f4c6a0','#d98b73','#647e70'],['#c9e0dc','#9ebca0','#527d70'],['#c8c9e8','#999bc5','#65769e'],['#f0d9b2','#c8aa87','#82977b'],['#f2ded2','#d6a6a0','#a15f59'],['#c7dfdf','#a2c6a2','#527e65']];
  const [sky, hill, ink] = palettes[index];
  return <svg className={styles.cover} viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="190" fill={sky}/>
    <circle cx="244" cy="45" r="28" fill="#fff0ce" opacity=".85"/>
    <g className={styles.clouds} fill="#fff9e9" opacity=".65"><path d="M-20 39Q15 20 40 39Q65 19 92 39Z"/><path d="M170 65Q200 43 225 65Q250 48 285 65Z"/></g>
    <path d="M0 123L72 50L122 104L202 35L320 119V190H0Z" fill={hill}/>
    <path d="M0 140Q70 94 145 132T320 112V190H0Z" fill={ink} opacity=".65"/>
    <path d="M0 165Q90 130 180 157T320 140V190H0Z" fill={ink}/>
    {index===0 ? <g><path d="M24 151L85 105H238L300 151L270 180H50Z" fill="#f5d6ac"/><path d="M54 151L101 119H222L270 151L250 170H72Z" fill="#527e65" stroke="#fff0ce"/><path d="M162 119V170" stroke="#fff0ce"/><ellipse cx="162" cy="145" rx="19" ry="10" fill="none" stroke="#fff0ce"/>{[45,275].map(x=><g key={x} stroke="#414d55" strokeWidth="3"><path d={'M'+x+' 130V66'}/><rect x={x-12} y="60" width="24" height="9" fill="#fff4cf"/></g>)}<path d="M0 181H320" stroke="#3c4e48" strokeWidth="12"/></g> : index===1 ? <g className={styles.train}><path d="M0 150H320M0 159H320" stroke="#4e5752" strokeWidth="3"/><rect x="38" y="111" width="232" height="35" rx="9" fill="#f7e9d1"/><path d="M38 136H270" stroke="#ce9566" strokeWidth="6"/>{Array.from({length:8},(_,k)=><rect key={k} x={48+k*27} y="118" width="19" height="11" rx="2" fill="#527d86"/>)}{[60,112,194,247].map(x=><circle key={x} cx={x} cy="147" r="5" fill="#374b4d"/>)}</g> : index===2 ? <g fill="#536481" stroke="#e5e4f4" strokeWidth="1">{[0,1,2,3,4,5].map(k=><g key={k}><rect x={45+k*40} y={90-(k%3)*20} width="29" height={65+(k%3)*20}/>{[0,1,2].map(j=><path key={j} d={'M'+(51+k*40)+' '+(105-(k%3)*20+j*13)+'h17'}/>)}</g>)}<path d="M20 159Q80 130 150 159T320 155V190H0Z" fill="#d8d9ef" stroke="none"/></g> : index===3 ? <g><rect x="35" y="28" width="250" height="135" rx="3" fill="#c49c79"/><rect x="44" y="36" width="232" height="94" fill="#dce5cc"/><path d="M44 100L105 53L180 110L240 65L276 100V130H44Z" fill="#8da78b"/><path d="M160 36V130" stroke="#b68d6e" strokeWidth="5"/><rect x="20" y="146" width="280" height="44" fill="#a77e60"/><rect x="108" y="96" width="103" height="59" rx="4" fill="#414e52"/><rect x="115" y="103" width="89" height="45" fill="#a9c4b0"/><path d="M126 114h35m-35 8h60m-60 8h45" stroke="#48675e" strokeWidth="3"/><path d="M98 156H221L231 162H89Z" fill="#ded7c4"/><rect x="42" y="128" width="42" height="8" fill="#d8b875"/><rect x="38" y="136" width="48" height="9" fill="#768c80"/></g> : index===4 ? <g transform="rotate(-8 160 95)"><rect x="92" y="18" width="135" height="158" rx="2" fill="#fff5e4"/><circle cx="117" cy="45" r="12" fill="#d6a6a0"/><path d="M138 39H205M138 49H188M107 70H209M107 84H195M107 98H209M107 112H182M107 126H209M107 140H190" stroke="#a68b82" strokeWidth="3"/><rect x="236" y="45" width="8" height="100" rx="4" fill="#a15f59"/><circle cx="205" cy="153" r="10" fill="none" stroke="#b75d55" strokeWidth="2"/></g> : <g><path d="M0 119H320V190H0Z" fill="#75a477"/><path d="M25 132H295V181H25ZM160 132V181" stroke="#e6ebd4" fill="none"/><ellipse cx="160" cy="156" rx="24" ry="13" fill="none" stroke="#e6ebd4"/>{[[92,145],[137,169],[198,143],[238,169]].map(([x,y],k)=><g key={k}><circle cx={x} cy={y-15} r="5" fill="#e9bd98"/><path d={'M'+x+' '+(y-9)+'l-5 13h10Z'} fill={k<2?'#e6d0a0':'#426b91'}/><path d={'M'+(x-3)+' '+(y+3)+'l-4 9m10-9 4 9'} stroke="#394f50" strokeWidth="3"/></g>)}<circle cx="168" cy="166" r="5" fill="#fff4df" stroke="#52635c"/></g>}
    <g fill="#f4c4cd" opacity=".8">{Array.from({length:12},(_,k)=><ellipse key={k} cx={(k*73+13)%320} cy={(k*37+9)%170} rx="3" ry="1.6" transform={'rotate('+k*23+' '+((k*73+13)%320)+' '+((k*37+9)%170)+')'}/>)}</g>
  </svg>;
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return <section className={styles.section} aria-labelledby="projects-heading">
    <span className="mono chapter-label">第02話 — THE CREATIONS</span>
    <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .45 }}>
      <h2 id="projects-heading" className={styles.heading}>Ideas in <span>bloom.</span></h2>
      <p className={styles.subtitle}>A little imagination. A lot of engineering.</p>
      <div className={styles.featured} aria-live="polite">
        {projects.map((project, i) => {
          if (i !== active) return null;
          return <article data-slot={i} key={project.name} className={`${styles.tile} ${styles.feature}`} data-active={active === i} aria-label={project.name + ' — demo concept'} style={{ color: "var(--color-text)" }}>
            <div className={styles.art} style={{ '--ink': project.color } as CSSProperties} aria-hidden="true"><ArchiveArt index={i}/><svg className={styles.blueprint} viewBox="0 0 320 190" fill="none" stroke="currentColor" strokeWidth="1.4">
<rect x="20" y="24" width="280" height="142" rx="9" fill="var(--color-background)" strokeOpacity=".35"/>
<path d="M20 43H300" strokeOpacity=".3"/>{[30,39,48].map(x=><circle key={x} cx={x} cy="34" r="2" fill="currentColor" stroke="none"/>)}
{i===0 ? <><rect x="32" y="54" width="172" height="77" rx="4" fill="currentColor" fillOpacity=".12"/><path d="M118 54V131M43 70H64V115H43M193 70H172V115H193"/><circle cx="118" cy="92" r="19"/><path d="M113 84L127 92L113 100Z" fill="currentColor"/>{[58,75,92,109].map(y=><rect key={y} x="216" y={y} width="70" height="9" rx="2" fill="currentColor" fillOpacity=".12"/>)}{[0,1,2,3,4].map(k=><rect key={k} x={32+k*52} y="140" width="46" height="14" rx="2" fill="currentColor" fillOpacity={.1+k*.07}/>)}</> : i===1 ? <><path d="M42 130L100 67L160 110L222 65L278 100M42 130L140 145L222 65" strokeWidth="2.5"/>{[[42,130],[100,67],[160,110],[222,65],[278,100],[140,145]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="var(--color-background)"/>)}<text x="34" y="151" fontSize="8" fill="currentColor" stroke="none">DEL</text><text x="265" y="118" fontSize="8" fill="currentColor" stroke="none">BBS</text></> : i===2 ? <>{[0,1,2].map(k=><g key={k}><rect x={32+k*87} y="55" width="78" height="31" rx="4" fill="currentColor" fillOpacity=".08"/><text x={40+k*87} y="73" fontSize="10" fill="currentColor" stroke="none">{['RESOURCES','HEALTH','ALERTS'][k]}</text></g>)}<path d="M35 145L65 120L90 130L120 104L150 119L180 99L210 112L245 91L285 103" strokeWidth="2.5"/></> : i===3 ? <>{[0,1,2].map(k=><g key={k}><rect x="42" y={55+k*33} width="236" height="25" rx="5" fill="currentColor" fillOpacity=".08"/><rect x="52" y={62+k*33} width="11" height="11" rx="2"/><path d={`M75 ${68+k*33}H${210-k*20}`} strokeWidth="3" strokeOpacity=".55"/></g>)}</> : i===4 ? <><rect x="105" y="51" width="110" height="105" rx="3"/><circle cx="123" cy="69" r="8" fill="currentColor" fillOpacity=".15"/><path d="M139 65H200M139 73H184"/>{[90,103,116,129,142].map(y=><path key={y} d={`M117 ${y}H202`} strokeOpacity=".45"/>)}</> : <><rect x="42" y="54" width="236" height="98" rx="5" fill="currentColor" fillOpacity=".1"/><path d="M160 54V152M42 78H80V128H42M278 78H240V128H278"/><circle cx="160" cy="103" r="23"/>{[[95,75],[120,130],[190,78],[220,120]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}</>}
<g className={styles.liveArt} stroke="var(--color-accent)" fill="none" strokeWidth="2">
{i===0 ? <><path className={styles.playhead} d="M34 136V158"/>{[58,75,92,109].map((y,k)=><rect key={y} className={styles.signal} style={{animationDelay:k*.18+'s'}} x="216" y={y} width="70" height="9" rx="2" fill="var(--color-accent)" stroke="none"/>)}</> : i===1 ? <path className={styles.trace} pathLength="1" d="M42 130L140 145L222 65L278 100"/> : i===2 ? <><path className={styles.trace} pathLength="1" d="M35 145L65 120L90 130L120 104L150 119L180 99L210 112L245 91L285 103"/>{[0,1,2].map(k=><circle key={k} className={styles.signal} style={{animationDelay:k*.2+'s'}} cx={100+k*87} cy="62" r="3" fill="var(--color-accent)" stroke="none"/>)}</> : i===3 ? <>{[0,1,2].map(k=><path key={k} className={styles.trace} style={{animationDelay:k*.3+'s'}} pathLength="1" d={`M54 ${67+k*33}l3 3 6 -7`}/>)}</> : i===4 ? <><path className={styles.scanline} d="M110 57H210"/>{[90,103,116,129,142].map((y,k)=><path key={y} className={styles.trace} style={{animationDelay:k*.15+'s'}} pathLength="1" d={`M117 ${y}H202`}/>)}</> : <><path className={styles.trace} pathLength="1" strokeDasharray="4 4" d="M95 75L120 130L190 78L220 120"/><circle className={styles.ball} cx="95" cy="75" r="4" fill="var(--color-accent)" stroke="none"/></>}
</g></svg><span className={styles.kanji}>{['映像','旅','雲','冒険','創造','蹴球'][i]}</span><span className={styles.previewLabel}>CONCEPT STUDY</span></div>
            <span className={styles.index}>{String(i+1).padStart(2,'0')}</span>
            <div className={styles.info}><strong>{project.name}</strong><span className={styles.category}>{project.category} · Concept</span><span className={styles.summary}>{summaries[i]}</span><span className={styles.tags}>{stacks[i].map(tech=>{ const brand = skills.find(s=>s.name===tech); return <span key={tech} style={brandStyle(brand?.color ?? (tech==='FFmpeg'?'#007808':tech==='PostgreSQL'?'#336791':'#D32F2F'))}>{brand ? <TechLogo logo={brand.logo}/> : tech==='FFmpeg' ? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 3H22L17 8H7V11H17L12 16H7V21H2Z"/></svg> : tech==='PostgreSQL' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5V19C4 23 20 23 20 19V5M4 12C4 16 20 16 20 12"/></svg> : <FileText aria-hidden="true"/>}<span>{tech}</span></span>; })}</span><div className={styles.projectContext}><p className={styles.description}>{project.description}</p><ul className={styles.featureList}>{features[i].map(feature=><li key={feature}>{feature}</li>)}</ul></div><span className={styles.links}><IconAction label="System Design" icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="8" y="2" width="8" height="6" rx="1"/><path d="M12 8V12M5 16V12H19V16"/><rect x="1" y="16" width="8" height="6" rx="1"/><rect x="15" y="16" width="8" height="6" rx="1"/></svg>} showLabel onClick={()=>setOpened(i)}/></span></div>
          </article>;
        })}
      </div>
      <div className={styles.shelf} role="group" aria-label="Choose a project">{projects.map((project, i) => <button type="button" key={project.name} aria-pressed={active === i} onClick={() => setActive(i)}><span className={styles.thumb}><ArchiveArt index={i}/></span>{project.name}</button>)}</div>
      <div className={styles.closing}><span>まだ途中</span><p>Always a work in progress.</p></div>
    </motion.div>
    {opened !== null && <BehindBuild key={opened} index={opened} name={projects[opened].name} description={projects[opened].description} preview={<div className={styles.productPreview}>{summaries[opened]}</div>} onClose={()=>setOpened(null)}/>}
  </section>;
}
