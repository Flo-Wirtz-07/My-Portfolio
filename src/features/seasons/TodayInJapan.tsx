import { useState } from 'react';
import { currentMicroseason } from './microseasons';

export default function TodayInJapan() {
  const [today] = useState(() => currentMicroseason());
  return <aside className="today" aria-label="Today in the traditional Japanese calendar">
    <span className="today-kanji" lang="ja">{today.kanji}</span>
    <span><strong>{today.name}</strong>Today in Japan’s old calendar of 72 small seasons. It changes about every five days.</span>
  </aside>;
}
