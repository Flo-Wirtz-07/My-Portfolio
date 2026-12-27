export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

/** Five chapters, one year. The story ends in the season where it began. */
export const chapters: { id: string; episode: string; title: string; season: Season; kanji: string }[] = [
  { id: 'beginning', episode: '第01話', title: 'The Beginning', season: 'spring', kanji: '春' },
  { id: 'work', episode: '第02話', title: 'The Creations', season: 'summer', kanji: '夏' },
  { id: 'experience', episode: '第03話', title: 'The Journey', season: 'autumn', kanji: '秋' },
  { id: 'activity', episode: '第04話', title: 'The Grind', season: 'winter', kanji: '冬' },
  { id: 'next', episode: '第05話', title: 'Next Episode', season: 'spring', kanji: '春' },
];
