# Saka Kominfo Sleman Profile

Website profil Saka Kominfo Sleman yang dibangun dengan Next.js dan diekspor sebagai situs statis untuk hosting cPanel.

## Development

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Build dan deploy ke cPanel

```bash
npm run build
```

Hasil build berada di folder `out/`. Unggah **isi** folder `out/` ke document root domain, bukan foldernya. Tidak perlu Node.js atau proses server yang berjalan di cPanel.

Saat memperbarui situs, jangan hapus item yang sudah ada di document root berikut:

- `.htaccess`
- `.well-known/`
- `wordfence-waf.php`
- folder `berita.sakakominfosleman.or.id/`

Periksa isi `.htaccess` sebelum mengunggah jika ada aturan rewrite yang berpotensi mengganggu file statis.

## Section berita

Tiga berita terbaru diambil di browser dari REST API publik WordPress di `https://berita.sakakominfosleman.or.id/wp-json/wp/v2/posts`. Tidak diperlukan API key atau environment variable. Jika permintaan gagal atau melewati batas waktu, section tetap menampilkan tautan CTA ke situs berita.
