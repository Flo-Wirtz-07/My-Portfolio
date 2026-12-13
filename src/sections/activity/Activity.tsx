import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './Activity.module.css';

type Day = { date: string; count: number };
type Data = { stale?: boolean; days: Day[]; stats: { label: string; value: number }[] };
type Platform = 'github' | 'leetcode';
const profiles = { github: 'https://github.com/Flo-Wirtz-07', leetcode: 'https://leetcode.com/u/Flo_Wirtz_07/' };
async function json(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Activity unavailable');
  return response.json();
}
async function load(platform: Platform, year: number, signal: AbortSignal): Promise<Data> {
  if (platform === 'github') {
    const [calendar, profile] = await Promise.all([
      json('https://github-contributions-api.jogruber.de/v4/Flo-Wirtz-07?y=' + year, signal),
      json('https://api.github.com/users/Flo-Wirtz-07', signal).catch(() => null),
    ]);
    if (!Array.isArray(calendar.contributions)) throw new Error('Invalid calendar');
    const days: Day[] = calendar.contributions.map((d: Day) => ({ date: d.date, count: d.count }));
    return { days, stats: [{ label: 'Contributions', value: days.reduce((n,d)=>n+d.count,0) }, {label:'Active days',value:days.filter(d=>d.count>0).length}, ...(typeof profile?.public_repos === 'number' ? [{label:'Public repositories',value:profile.public_repos}] : [])] };
  }
  // Keep the last successful response for temporary upstream outages.
  const cacheKey = 'leetcode-activity-v1:' + year;
  try {
  const [calendar, solved] = await Promise.all([
    (async () => {
      for (let attempt = 0; attempt < 3; attempt++) {
        if (signal.aborted) throw new Error('Cancelled');
        try {
          const result = await json('https://alfa-leetcode-api.onrender.com/Flo_Wirtz_07/calendar?year=' + year, signal);
          if (result.submissionCalendar == null) throw new Error('Invalid calendar');
          return result;
        } catch (error) {
          if (signal.aborted || attempt === 2) throw error;
          await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
        }
      }
      throw new Error('LeetCode unavailable');
    })(),
    json('https://alfa-leetcode-api.onrender.com/Flo_Wirtz_07/solved', signal).catch(()=>null),
  ]);
  const raw = typeof calendar.submissionCalendar === 'string' ? JSON.parse(calendar.submissionCalendar) : calendar.submissionCalendar;
  if (!raw || typeof raw !== 'object') throw new Error('Invalid calendar');
  const days = Object.entries(raw).map(([timestamp,count])=>({date:new Date(Number(timestamp)*1000).toISOString().slice(0,10),count:Number(count)})).filter(d=>d.date.startsWith(String(year)));
  const result: Data = {days,stats:[{label:'Submissions',value:days.reduce((n,d)=>n+d.count,0)},{label:'Active days',value:days.filter(d=>d.count>0).length},...(typeof solved?.solvedProblem === 'number'?[{label:'Problems solved (all time)',value:solved.solvedProblem}]:[])]};
  try { localStorage.setItem(cacheKey, JSON.stringify(result)); } catch { /* storage optional */ }
  return result;
  } catch (error) {
    if (signal.aborted) throw error;
    try { const cached = localStorage.getItem(cacheKey); if (cached) return {...JSON.parse(cached), stale: true}; } catch { /* storage optional */ }
    throw error;
  }
}
function Calendar({platform}: {platform:Platform}) {
  const [offset,setOffset]=useState(0);
  const now = new Date();
  const today = [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
  const first = new Date(Date.UTC(now.getFullYear(),now.getMonth()-2-offset*3,1));
  const end = new Date(Date.UTC(now.getFullYear(),now.getMonth()+1-offset*3,1));
  const year = end.getUTCFullYear() === first.getUTCFullYear() ? first.getUTCFullYear() : new Date(end.getTime()-86400000).getUTCFullYear();
  const firstYear = first.getUTCFullYear();
  const [state,setState] = useState<{key:string;data?:Data;error?:boolean}>({key:''});
  const [selected,setSelected] = useState('');
  const [retry,setRetry] = useState(0);
  const key = platform + firstYear + ':' + year + ':' + retry;
  useEffect(()=>{
    const controller = new AbortController();
    Promise.all(Array.from(new Set([firstYear,year]),y=>load(platform,y,controller.signal))).then(results=>({days:results.flatMap(r=>r.days),stats:results[results.length-1].stats,stale:results.some(r=>r.stale)})).then(data=>{if(!controller.signal.aborted)setState({key,data})}).catch(()=>{if(!controller.signal.aborted)setState({key,error:true})});
    return ()=>controller.abort();
  },[platform,year,firstYear,key]);
  const data = state.key===key?state.data:undefined;
  const error = state.key===key&&state.error;
  const length = Math.round((end.getTime()-first.getTime())/86400000);
  const counts = new Map(data?.days.map(d=>[d.date,d.count]));
  
  const cells = Array.from({length},(_,i)=>{const date=new Date(first.getTime()+i*86400000).toISOString().slice(0,10);return {date,count:counts.get(date)??0}});
  const visible = cells.filter(d=>d.date<=today);
  const max = Math.max(1,...visible.map(d=>d.count));
  const columns = Math.max(1,Math.ceil((visible.length+first.getUTCDay())/7));
  return <article className={styles.platform} data-platform={platform}>
    <header className={styles.row}><h3><a className={styles.profile} href={profiles[platform]} target="_blank" rel="noreferrer"><img alt="" src={'https://cdn.simpleicons.org/'+platform+'/'+(platform==='github'?'ffffff':'ffa116')}/>{platform==='github'?'GitHub':'LeetCode'} ↗</a></h3><div className={styles.period}><button aria-label="Previous three months" onClick={()=>{setOffset(v=>v+1);setSelected('')}}>‹</button><span>{first.toLocaleString('en',{month:'short',timeZone:'UTC'})}–{new Date(end.getTime()-86400000).toLocaleString('en',{month:'short',timeZone:'UTC'})} {year}</span><button aria-label="Next three months" disabled={!offset} onClick={()=>{setOffset(v=>Math.max(0,v-1));setSelected('')}}>›</button></div></header>
    {data?<>{data.stale&&<small>Last saved activity · live service unavailable</small>}<div className={styles.stats}>{data.stats.map(s=><div key={s.label}><strong>{(s.label==='Contributions'||s.label==='Submissions'?visible.reduce((n,d)=>n+d.count,0):s.label==='Active days'?visible.filter(d=>d.count>0).length:s.value).toLocaleString()}</strong><small>{s.label}{s.label==='Contributions'||s.label==='Submissions'||s.label==='Active days'?' · period':''}</small></div>)}</div>
    <div className={styles.scroll}><div className={styles.months} style={{gridTemplateColumns:'repeat('+columns+', minmax(0, 1fr))'}}>{visible.filter(d=>d.date.endsWith('-01')).map(d=><span key={d.date} style={{gridColumn:Math.floor(((Date.parse(d.date)-first.getTime())/86400000+first.getUTCDay())/7)+1}}>{new Date(d.date+'T00:00:00Z').toLocaleString('en',{month:'short',timeZone:'UTC'})}</span>)}</div><div className={styles.calendar} style={{gridTemplateColumns:'repeat('+columns+', minmax(0, 1fr))'}}>
      {Array.from({length:first.getUTCDay()},(_,i)=><span key={'pad'+i}/>)}
      {visible.map((d,i)=>{const level=d.count?Math.min(4,Math.ceil(d.count/max*4)):0;const label=d.date+': '+d.count+' '+(platform==='github'?'contributions':'submissions');return <button type="button" key={d.date} className={styles.cell} data-level={level} data-month={d.date.slice(5,7)} disabled={d.date>today} aria-label={label} title={label} onMouseEnter={()=>setSelected(label)} onFocus={()=>setSelected(label)} onClick={()=>setSelected(label)} style={{animationDelay:Math.floor(i/7)*12+'ms'}}/>})}
    </div></div><div className={styles.row}><small aria-live="polite">{selected?selected:'Explore a day to see activity.'}</small><div className={styles.legend}>Less {Array.from({length:5},(_,i)=><i key={i} data-level={i}/>)} More</div></div></>:error?<p className={styles.status}>{platform==='leetcode'?'LeetCode service temporarily unavailable.':'Activity unavailable.'} <button onClick={()=>setRetry(v=>v+1)}>Retry</button></p>:<p className={styles.status}>Loading activity…</p>}
  </article>;
}
export default function Activity(){
  const reduced=useReducedMotion();
  return <section id="activity" className={styles.section} aria-labelledby="activity-heading"><motion.div initial={reduced?false:{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:reduced?0:.45}}><div className={styles.banner}><span className="mono chapter-label">第04話 — THE GRIND</span><div className={styles.row}><h2 id="activity-heading">Better than yesterday.</h2></div><p className={styles.subtitle}>昨日の自分を超える。 — A little better, every day.</p></div><div className={styles.panels}><Calendar platform="github"/><Calendar platform="leetcode"/></div><p className={styles.end}>継続は力なり — Consistency is strength.</p></motion.div></section>;
}
