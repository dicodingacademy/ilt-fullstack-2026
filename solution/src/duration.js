export function formatDuration(duration) {
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;

  // padStart menambahkan 0 di depan agar detik selalu dua angka.
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function calculateTotalDuration(musics) {
  let total = 0;

  for (const music of musics) {
    total = total + music.duration;
  }

  return total;
}
