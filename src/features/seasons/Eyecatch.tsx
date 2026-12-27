import { AnimatePresence, motion } from 'motion/react';
import { chapters } from './chapters';

/** The short title card anime uses between scenes. Only shown when jumping. */
export default function Eyecatch({ index }: { index: number | null }) {
  const c = index === null ? null : chapters[index];
  return <AnimatePresence>{c && <motion.div key={index} className="eyecatch" data-card={c.season} aria-hidden="true"
    initial={{ clipPath: 'polygon(0 0,0 0,-30% 100%,-30% 100%)' }}
    animate={{ clipPath: 'polygon(0 0,130% 0,100% 100%,-30% 100%)' }}
    exit={{ clipPath: 'polygon(130% 0,130% 0,100% 100%,100% 100%)' }}
    transition={{ duration: .42, ease: [.7, 0, .2, 1] }}>
    <motion.span className="eyecatch-kanji" lang="ja" initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 1.1, ease: 'easeOut' }}>{c.kanji}</motion.span>
    <motion.div className="eyecatch-title" initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: .16, duration: .4 }}><span lang="ja">{c.episode}</span><strong>{c.title}</strong></motion.div>
    <motion.img src={`${import.meta.env.BASE_URL}assets/character/avatar.png`} alt="" initial={{ y: 90 }} animate={{ y: 0 }} transition={{ delay: .1, type: 'spring', stiffness: 260, damping: 18 }} />
  </motion.div>}</AnimatePresence>;
}
