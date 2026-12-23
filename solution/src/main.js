import musics from './data.js';
import { formatDuration, calculateTotalDuration } from './duration.js';
import { filterMusicsByAuthor } from './filter.js';

const total = calculateTotalDuration(musics);
console.log(`Total durasi: ${formatDuration(total)}`);

const filteredMusics = filterMusicsByAuthor(musics, 'Patrick A');
console.log('Lagu dari Patrick A:');

for (const music of filteredMusics) {
  console.log(`- ${music.title} (${formatDuration(music.duration)})`);
}
