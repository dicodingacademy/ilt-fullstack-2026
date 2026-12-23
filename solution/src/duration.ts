type Music = { title: string; author: string; duration: number };

export function formatDuration(duration: number): string {
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;

  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function calculateTotalDuration(musics: Music[]): number {
  let total = 0;

  for (const music of musics) {
    total = total + music.duration;
  }

  return total;
}

// Aktifkan baris berikut untuk melihat error dari TypeScript.
// formatDuration('305');
