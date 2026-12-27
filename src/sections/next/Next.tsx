import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import styles from './Next.module.css';

export default function Next({ children }: { children?: ReactNode }) {
  return <section className={styles.section} aria-labelledby="next-heading">
    <span className="mono chapter-label">第05話 — NEXT EPISODE</span>
    <div className={styles.layout}>
      <div>
        <h2 id="next-heading">Next time, <span>with you?</span></h2>
        <p>Winter ends, the blossom comes back, and a new story starts. If you’re building something in cloud, or need one more player on Sunday, let’s write it together.</p>
        <div className={styles.links}>
          <a href="https://github.com/Flo-Wirtz-07" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href="https://leetcode.com/u/Flo_Wirtz_07/" target="_blank" rel="noreferrer">LeetCode <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <div className={styles.preview}><span lang="ja" aria-hidden="true">次回予告</span><img src={`${import.meta.env.BASE_URL}assets/character/avatar.png`} alt="Bishal as a chibi footballer" /></div>
    </div>
    {children}
    <p className={styles.end}><span lang="ja">つづく</span> To be continued</p>
  </section>;
}
