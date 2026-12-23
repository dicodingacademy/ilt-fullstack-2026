import { test } from 'node:test';
import assert from 'node:assert';
import { formatDuration, calculateTotalDuration } from '../src/duration.js';

test('formatDuration mengubah 305 detik menjadi 5:05', () => {
  assert.strictEqual(formatDuration(305), '5:05');
});

test('formatDuration mengubah 600 detik menjadi 10:00', () => {
  assert.strictEqual(formatDuration(600), '10:00');
});

test('calculateTotalDuration menjumlahkan semua lagu', () => {
  const musics = [{ duration: 100 }, { duration: 200 }];

  assert.strictEqual(calculateTotalDuration(musics), 300);
});
