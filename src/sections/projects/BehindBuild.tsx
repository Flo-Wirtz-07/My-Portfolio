import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import styles from './Projects.module.css';

const designs = [
 { nodes:['React UI','Python API','Scene engine','FFmpeg','Local files'], roles:['Accept scripts and media assets.','Coordinate generation jobs.','Convert scripts into timed scenes.','Render audio and video.','Store assets and exports.'], decision:'Local-first rendering avoids cloud compute fees.', tradeoff:'Rendering speed depends on local hardware.', scale:'Add a job queue, rendering workers and object storage.' },
 { nodes:['React UI','Route API','Graph search','Availability API','Route results'], roles:['Collect origin, destination and dates.','Validate and coordinate route requests.','Rank feasible split journeys and transfers.','Retrieve authorized availability and delay data.','Return ranked routes with uncertainty.'], decision:'Use a time-dependent graph with transfer buffers.', tradeoff:'Availability changes quickly; results cannot guarantee tickets.', scale:'Cache schedules, parallelize availability checks and rate-limit requests.' },
 { nodes:['Dashboard','Query API','Metrics collector','Time-series store','Alerts'], roles:['Display resource health.','Serve filtered metrics.','Collect authorized cloud telemetry.','Persist historical measurements.','Evaluate alert rules.'], decision:'Separate telemetry collection from dashboard queries.', tradeoff:'Polling frequency affects cost and freshness.', scale:'Partition collectors and introduce a durable ingestion queue.' },
 { nodes:['React UI','Quest API','Progress events','Rules engine','Progress DB'], roles:['Display quests and progress.','Validate submissions.','Record completed activities.','Evaluate milestones.','Persist learner state.'], decision:'Represent progress as events with idempotent updates.', tradeoff:'Event replay and consistency add complexity.', scale:'Introduce asynchronous consumers and a durable event log.' },
 { nodes:['Editor','Document API','Template engine','PDF renderer','Export'], roles:['Collect résumé content.','Validate structured document data.','Apply selected templates.','Generate PDF output.','Deliver the document.'], decision:'Separate structured content from presentation templates.', tradeoff:'PDF layout needs careful pagination and font handling.', scale:'Queue rendering jobs and isolate workers.' },
 { nodes:['League UI','League API','Fixture engine','Results service','Database'], roles:['Manage teams and fixtures.','Validate league operations.','Generate schedules with constraints.','Calculate standings from results.','Persist teams, matches and scores.'], decision:'Keep fixture generation separate from standings calculation.', tradeoff:'Venue and time constraints can make scheduling expensive.', scale:'Run scheduling asynchronously and cache standings.' },
];

export default function BehindBuild({index,name,description,preview,onClose}:{index:number;name:string;description:string;preview:ReactNode;onClose:()=>void}) {
 const ref=useRef<HTMLDialogElement>(null);
 const [tab,setTab]=useState('Architecture');
 const [selected,setSelected]=useState(0);
 const reduced=useReducedMotion();
 const d=designs[index];
 useEffect(()=>{const el=ref.current;el?.showModal();return()=>{el?.close();};},[]);
 return <dialog ref={ref} className={styles.dialog} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
 <div className={styles.dialogBody}>
 <header className={styles.dialogHeader}><div><span className={styles.category}>設計 — BEHIND THE BUILD / CONCEPT</span><h2>{name}</h2></div><button type="button" onClick={onClose} aria-label="Close project details">×</button></header>
 <div className={styles.tabs} aria-label="Project perspective">{['Product','Architecture','Engineering'].map(t=><button type="button" key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>
 {tab==='Product'?<>{preview}<p>{description}</p></>:tab==='Architecture'?<><div className={styles.diagram}><svg viewBox="0 0 560 220" role="img" aria-label={d.nodes.join(' to ')}>
 {d.nodes.slice(0,-1).map((_,i)=><g key={i}><path d={`M${i*112+103} 105H${(i+1)*112+9}`} stroke="currentColor" opacity=".5" fill="none"/>{!reduced&&<circle r="3" fill="var(--color-accent)"><animateMotion dur="1.8s" repeatCount="indefinite" path={`M${i*112+103} 105H${(i+1)*112+9}`}/></circle>}</g>)}
 {d.nodes.map((n,i)=><g key={n}><rect x={i*112+9} y="77" width="94" height="56" rx="7" fill="var(--color-background)" stroke={selected===i?'var(--color-accent)':'var(--color-border)'}/><text x={i*112+56} y="109" textAnchor="middle" fontSize="10" fill="currentColor">{n}</text></g>)}</svg></div><div className={styles.tabs}>{d.nodes.map((n,i)=><button type="button" key={n} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{n}</button>)}</div><p>{d.roles[selected]}</p></>:<div className={styles.notes}>{[['Architectural decision',d.decision],['Trade-off',d.tradeoff],['Future scalability',d.scale]].map(([a,b])=><section key={a}><span className={styles.category}>{a}</span><p>{b}</p></section>)}</div>}
 <p className={styles.category}>Proposed design · Not a deployed system</p></div></dialog>;
}
