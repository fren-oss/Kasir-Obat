# Kasir Obat (ObatKu)

Aplikasi kasir apotek berbasis React dan Vite dengan Google Sheets sebagai penyimpanan data melalui Google Apps Script.

## 🚀 Fitur

- ✅ **Transaksi Penjualan** - Keranjang belanja, pembayaran, kembalian
- ✅ **Manajemen Stok** - Pencatatan obat masuk, peringatan stok menipis
- ✅ **Riwayat Transaksi** - Rekap penjualan dan grafik
- ✅ **Filter & Pencarian** - Kategori obat dan search realtime
- ✅ **PWA Ready** - Install ke home screen (Android/iOS)
- ✅ **Responsive** - Desktop, tablet, dan mobile
- ✅ **Dark Mode UI** - Modern interface dengan skeleton loading

## 📦 Teknologi

- **Frontend**: React 18 + Vite
- **UI**: Framer Motion, Lucide Icons
- **Backend**: Google Apps Script + Google Sheets
- **Deployment**: Vercel
- **PWA**: Service Worker, Web Manifest

## 🛠️ Setup Lokal

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` dan isi `VITE_SCRIPT_URL` dengan URL Google Apps Script.

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build untuk production**
   ```bash
   npm run build
   ```

## 🔗 Google Apps Script Setup

1. Buat Google Spreadsheet baru
2. Buat 3 sheets: `Obat`, `Penjualan`, `Pembelian`
3. Buka **Extensions** → **Apps Script**
4. Copy code dari `apps-script/Code.gs`
5. Deploy sebagai **Web App**
6. Set akses ke **Anyone**
7. Copy deployment URL ke `.env`

## 📁 Struktur Project

```
.
├── src/
│   ├── pages/           # Kasir, Stok, Pembelian, Riwayat
│   ├── App.jsx          # Main app + routing
│   ├── api.js           # Google Sheets API
│   ├── lib.js           # Utils
│   ├── motion.js        # Framer Motion configs
│   └── styles.css       # Global styles
├── public/
│   ├── icon-192.png     # PWA icon
│   ├── icon-512.png     # PWA icon
│   ├── manifest.json    # PWA manifest
│   └── sw.js            # Service worker
├── apps-script/         # Backend code
├── .env                 # Environment variables
├── index.html           # Entry point
└── vite.config.js       # Vite config
```

## 🌐 Deployment

App sudah ter-deploy di: **https://kasir-obat.vercel.app**

### Deploy ke Vercel:
1. Push code ke GitHub
2. Import project di Vercel
3. Add environment variable `VITE_SCRIPT_URL`
4. Deploy!

## 👤 Author

Developed by **Fren**

## 📄 License

MIT License
