# SATU DATA — Pengelolaan Sampah DKI Jakarta

Dashboard front-end sederhana untuk melihat ringkasan indikator pengelolaan sampah dan membandingkan enam wilayah DKI Jakarta.

## Fitur

- Ringkasan statistik pengelolaan sampah.
- Perbandingan dua wilayah berdasarkan persentase sampah terkelola, timbulan sampah per hari, dan BSU aktif.
- Peringkat wilayah berdasarkan persentase sampah terkelola.
- Panel detail indikator untuk setiap wilayah.
- Tata letak responsif dengan Bootstrap 5 dan CSS khusus.

## Teknologi

- HTML5
- CSS3
- JavaScript tanpa framework
- Bootstrap 5.3.8 melalui CDN

## Menjalankan proyek

1. Unduh atau clone repository.
2. Buka folder proyek.
3. Jalankan `Pembuangan.html` di browser. Untuk pengembangan, disarankan memakai server lokal seperti ekstensi Live Server di Visual Studio Code.
4. Pastikan koneksi internet aktif agar Bootstrap dan gambar eksternal dapat dimuat.

## Struktur berkas

```text
Tugas_PemrogramanWebs/
├── Pembuangan.html   # Struktur halaman dashboard
├── style.css         # Styling khusus dan layout responsif
├── data.js           # Data indikator per wilayah
├── adukota.js        # Fitur perbandingan dua wilayah
├── peringkat.js      # Peringkat persentase sampah terkelola
├── detail.js         # Detail data per wilayah
└── aset/             # Aset gambar lokal
```

## Catatan data

Angka yang tampil pada dashboard berasal dari data yang ditanam langsung di HTML dan `data.js`. Sebelum dipakai sebagai sumber informasi resmi, cocokkan kembali nilai, satuan, periode, dan sumber setiap indikator dengan dokumen aslinya. Khususnya, persentase pengelolaan Pulau Seribu memiliki catatan yang perlu diverifikasi.

## Batasan

Proyek ini merupakan front-end statis. Data tidak diperbarui otomatis dari API atau basis data; perubahan data harus dilakukan pada berkas sumber terkait.
