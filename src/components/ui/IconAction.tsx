import type { ReactNode } from 'react';
import styles from './IconAction.module.css';
type Props = {label:string; icon:ReactNode; href?:string; onClick?:()=>void; unavailable?:boolean; showLabel?:boolean};
export default function IconAction({label,icon,href,onClick,unavailable,showLabel}:Props){
 const content=<>{icon}{showLabel&&<span>{label}</span>}</>;
 const title=unavailable?label+' — not published':label;
 return href&&!unavailable?<a className={styles.action} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={title}>{content}</a>:<button className={styles.action} type="button" disabled={unavailable||!onClick} aria-label={title} title={title} onClick={e=>{e.stopPropagation();onClick?.();}}>{content}</button>;
}
export function GitHubIcon(){return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.8 2.06 3.28 1.47.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.7 10.7 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v2.58c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg>;}
