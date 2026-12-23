# ILT-2 JavaScript Essentials

## Pengantar

ILT 2 mengangkat materi dasar JavaScript, module, unit test, dan TypeScript. Studi kasusnya melanjutkan Calm Playlist dari ILT 1. Tampilannya sudah dibuat, sekarang kita menyusun logikanya.

Hands-on kali ini berjalan di terminal menggunakan Node.js. Logika yang dibuat adalah sebagai berikut.

1. Menghitung total durasi lagu.
2. Mengubah detik menjadi format menit dan detik.
3. Memilih lagu berdasarkan author.
4. Menguji function dengan unit test.

### Prerequisite Tools

- Visual Studio Code atau IBM Bob
- Node.js versi 22.18 atau lebih baru

## Petunjuk

Branch repository ini mengandung dua direktori yang bersifat starter dan solution project. Sebagai pembuka sesi hands-on demo, instruktur dipersilakan untuk memanfaatkan project dalam direktori `starter`.

Pada direktori `starter`, berkas `package.json` dan data lagu telah disediakan. Instruktur cukup melengkapi bagian bertanda `TODO` dengan urutan berikut.

1. Membuka data lagu dengan default export pada `src/data.js`.
2. Membuat function durasi pada `src/duration.js`.
3. Membuat function filter pada `src/filter.js`.
4. Menjalankan semuanya dari `src/main.js`.
5. Menulis unit test pada `test/duration.test.js`.

Langkah 1 sampai 5 tidak memerlukan `npm install`.

## Struktur Proyek

```
starter/
├── package.json
├── tsconfig.json
├── src/
│   ├── data.js           menyimpan data lagu
│   ├── duration.js       berisi function untuk durasi
│   ├── filter.js         berisi function untuk memilih lagu
│   └── main.js           menjalankan program
└── test/
    └── duration.test.js  menguji function durasi
```

Direktori `solution` memiliki tambahan `src/duration.ts` sebagai contoh versi TypeScript.

## Hasil Akhir Proyek

Jalankan program dengan perintah berikut.

```shell
$ node src/main.js
Total durasi: 22:34
Lagu dari Patrick A:
- Lofi Orchestra (4:22)
- For a Dream (3:49)
- Summer Rain (5:05)
```

Jalankan unit test dengan perintah berikut.

```shell
$ node --test
✔ formatDuration mengubah 305 detik menjadi 5:05
✔ formatDuration mengubah 600 detik menjadi 10:00
✔ calculateTotalDuration menjumlahkan semua lagu
ℹ pass 3
ℹ fail 0
```

## Data Lagu

Judul dan author sama dengan ILT 1. Durasinya disimpan dalam satuan detik.

| Judul | Author | Durasi (detik) | Tampilan |
| --- | --- | --- | --- |
| Coverless Book | Amir Firouzfard | 264 | 4:24 |
| Lofi Orchestra | Patrick A | 262 | 4:22 |
| For a Dream | Patrick A | 229 | 3:49 |
| Good Night | FASSound | 147 | 2:27 |
| Summer Rain | Patrick A | 305 | 5:05 |
| Lofi Study | FASSound | 147 | 2:27 |

## Menemukan Bug dengan Unit Test

Tulis `formatDuration` versi berikut terlebih dahulu. Versi ini sengaja mengandung bug agar siswa melihat manfaat unit test.

```js
export function formatDuration(duration) {
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;

  return `${minutes}:${seconds}`;
}
```

Total durasi tetap tampil benar, yaitu `22:34`. Namun, durasi Summer Rain tampil sebagai `5:5` dan dua unit test gagal.

```shell
'5:5' !== '5:05'
'10:0' !== '10:00'
```

Perbaiki dengan `padStart`, lalu jalankan `node --test` lagi sampai semua test lulus.

```js
return `${minutes}:${String(seconds).padStart(2, '0')}`;
```

## Versi TypeScript (Opsional)

1. Jalankan `npm install` untuk memasang TypeScript.
2. Salin `src/duration.js` menjadi `src/duration.ts`, lalu tambahkan tipe data.
3. Panggil `formatDuration('305')` di akhir berkas. Code editor akan menandai error.
4. Jalankan `npx tsc --noEmit` untuk mengecek tipe data dari terminal.

```shell
src/duration.ts(21,16): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

Nomor baris pada pesan error dapat berbeda, tergantung isi berkas.

## Membuat Proyek dari Folder Kosong

Jika instruktur ingin memulai tanpa `starter`, jalankan `npm init -y`, lalu periksa nilai `type` pada `package.json`. npm versi baru mengisinya dengan `commonjs`. Ganti nilainya menjadi `module` agar `import` dan `export` dapat digunakan.

```json
{
  "type": "module"
}
```

## Checklist Live Demo

Instruktur dapat memanfaatkan checklist live demo berikut agar sesi hands-on lebih terstruktur.

- [ ] Menyiapkan starter project yang telah disediakan.
- [ ] Menyusun logika Calm Playlist dengan dasar JavaScript.
  - [ ] Membuat `formatDuration` dengan `Math.floor` dan `%`.
  - [ ] Membuat `calculateTotalDuration` dengan `for...of`.
  - [ ] Membuat `filterMusicsByAuthor` dengan `for...of` dan `if`.
- [ ] Menghubungkan berkas dengan module.
  - [ ] Menggunakan default export pada `data.js`.
  - [ ] Menggunakan named export pada `duration.js` dan `filter.js`.
  - [ ] Menggunakan `import` pada `main.js`.
- [ ] Menguji function durasi dengan unit test.
  - [ ] Menunjukkan dua test yang gagal.
  - [ ] Memperbaiki `formatDuration` dengan `padStart`.
  - [ ] Menjalankan test sampai semuanya lulus.
- [ ] Mencoba versi TypeScript (opsional).
