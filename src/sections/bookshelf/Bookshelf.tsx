import { useState } from 'react';
import type { CSSProperties } from 'react';
import styles from './Bookshelf.module.css';

// Preview collection; replace these entries with your own reading list.
const books = [
  { title: 'Atomic Habits', author: 'James Clear', isbn: '9780735211292', color: '#d1b780', ink: '#30291f', height: 184, width: 124, depth: 32 },
  { title: 'Deep Work', author: 'Cal Newport', isbn: '9781455586691', color: '#314b60', ink: '#fff', height: 190, width: 127, depth: 31 },
  { title: 'The Psychology of Money', author: 'Morgan Housel', isbn: '9780857197689', color: '#52654b', ink: '#fff', height: 176, width: 116, depth: 29 },
  { title: 'Ikigai', author: 'Héctor García & Francesc Miralles', isbn: '9780143130727', color: '#a6534c', ink: '#fff', height: 168, width: 112, depth: 26 },
];

function BookCover({ isbn, title, author }: { isbn: string; title: string; author: string }) {
  const [source, setSource] = useState(0);
  const urls = [
    `${import.meta.env.BASE_URL}assets/books/${isbn}.jpg`,
    `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`,
  ];
  return <span className={styles.cover}>
    {source < urls.length ? <img src={urls[source]} alt={`Published cover of ${title}`} draggable={false} onError={() => setSource(s => s + 1)} /> :
      <span className={styles.unavailable}><strong>{title}</strong><small>{author}</small><small>Cover unavailable</small></span>}
  </span>;
}

export default function Bookshelf() {
  const [selected, setSelected] = useState<string | null>(null);
  return <section className={styles.section} id="bookshelf" aria-labelledby="bookshelf-heading">
    <span className="mono chapter-label">第05話 — ON MY SHELF</span>
    <h2 id="bookshelf-heading">Between the pages.</h2>
    <p className={styles.subtitle}>A little of what I've been reading.</p>
    <div className={styles.scroll}>
      <div className={styles.stage}>
        <div className={styles.books}>
          {books.map(book => <button key={book.isbn} type="button"
            className={styles.book} data-open={selected === book.isbn}
            aria-label={`${book.title} by ${book.author}`} aria-pressed={selected === book.isbn}
            onClick={() => setSelected(current => current === book.isbn ? null : book.isbn)}
            style={{ '--book-height': `${book.height}px`, '--book-width': `${book.width}px`, '--book-depth': `${book.depth}px`, '--book-color': book.color, '--book-ink': book.ink } as CSSProperties}>
            <span className={styles.solid}>
              <BookCover isbn={book.isbn} title={book.title} author={book.author} />
              <span className={styles.spine} aria-hidden="true"><strong>{book.title}</strong><small>{book.author}</small></span>
              <span className={styles.pages} aria-hidden="true" />
            </span>
          </button>)}
        </div>
        <div className={styles.plank} aria-hidden="true" />
      </div>
    </div>
    <p className={styles.hint}>CLICK A BOOK TO TURN IT · CLICK AGAIN TO CLOSE</p>
  </section>;
}
