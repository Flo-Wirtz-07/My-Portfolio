import { useEffect, useState } from 'react';
import { chapters } from './chapters';

/** The chapter currently being read, based on the middle of the screen. */
export function useChapter() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
        let index = 0;
        chapters.forEach((c, i) => {
          const top = document.getElementById(c.id)?.getBoundingClientRect().top;
          if (top !== undefined && top < innerHeight * .5) index = i;
        });
        setCurrent(atEnd && scrollY > 0 ? chapters.length - 1 : index);
      });
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);
  useEffect(() => { document.documentElement.dataset.season = chapters[current].season; document.documentElement.dataset.chapter = String(current); }, [current]);
  return current;
}
