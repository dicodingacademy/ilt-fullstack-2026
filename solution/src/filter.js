export function filterMusicsByAuthor(musics, author) {
  const result = [];

  for (const music of musics) {
    if (music.author === author) {
      result.push(music);
    }
  }

  return result;
}
