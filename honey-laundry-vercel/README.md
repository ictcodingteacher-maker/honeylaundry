# Honey Laundry Kasir - tampilan di Vercel, server tetap Apps Script + Google Sheets

public/index.html   aplikasi kasir
public/invoice.html halaman invoice pelanggan (alamat /invoice)
public/config.js    TEMPAT MENEMPEL alamat Apps Script (/exec)
public/shim.js      mengirim panggilan tampilan ke Apps Script

Langkah lengkap ada di balasan chat. Ringkasnya:
1. Ganti Code.gs di Apps Script dengan versi v10, lalu deploy ulang (akses: Siapa saja).
2. Tempel alamat /exec ke public/config.js.
3. Unggah ke GitHub, import ke Vercel.
4. Di tab Layanan, isi "Link halaman invoice" dengan https://NAMA-ANDA.vercel.app/invoice
