# fivemanage

Resource FiveM untuk mengunggah gambar dari sebuah link ke Fivemanage.

## Yang Dibutuhkan

- Server FiveM (FXServer) yang sudah mendukung Lua 5.4 dan Node.js 22.
- API key dari akun Fivemanage.

## Cara Pasang

1. Masukkan folder `fivemanage` ke dalam folder `resources` di server FiveM kamu. Jangan ubah nama foldernya.
2. Buka file `api_key.lua`, lalu isi API key Fivemanage kamu di antara tanda kutip:

   ```lua
   FIVEMANAGE_API_KEY = "ISI_API_KEY_KAMU"
   ```

3. Buka file `server.cfg`, lalu tambahkan baris ini di atas script lain yang membutuhkan `fivemanage`:

   ```cfg
   ensure fivemanage
   ```

4. Simpan semua file, lalu restart server kamu. (Kamu juga bisa ketik `refresh` lalu `ensure fivemanage` di console server.)

## Jika Upload Gagal

Cek console server. Kalau muncul pesan `[alura_lib Fivemanage Error]`, periksa hal berikut:

- `Failed to download image`: link gambar tidak valid atau tidak bisa dibuka oleh server.
- `Upload failed`: API key di `api_key.lua` belum benar atau ditolak oleh Fivemanage.
- Tidak ada pesan error tetapi hasil kosong: link gambar kosong atau proses memakan waktu lebih dari 15 detik.

## Catatan Penting

Jangan kirim atau unggah file `api_key.lua` yang sudah berisi key asli ke tempat umum. File ini hanya berjalan di sisi server, jadi pemain tidak bisa melihat isinya.

## Contoh Pemakaian (Khusus Pembuat Script)

Kalau kamu hanya memasang resource ini untuk kebutuhan script lain, lewati bagian ini.

```lua
local url = exports['fivemanage']:Upload('https://contoh.com/gambar.png')

if url then
    print('Berhasil: ' .. url)
else
    print('Gagal upload')
end
```

## Discord

Kalau kamu butuh bantuan pemasangan atau ingin gabung ke komunitas:

- NATIVE STORE.ID (Store): https://discord.gg/HDUcsHSF8z
- Gaming Gang (Community): https://discord.gg/wcDcSmEfPr
