# 🏛️ Wisata Yogyakarta — Praktikum React (Modul 14)

Aplikasi web sederhana berbasis **React JS** yang menampilkan destinasi wisata unggulan di Yogyakarta. Dibuat sebagai tugas praktikum Modul 14 mata kuliah Pemrograman Web.

---

## 📋 Deskripsi Proyek

Aplikasi ini menampilkan 6 destinasi wisata Yogyakarta dalam bentuk kartu (*card*) yang responsif, menggunakan komponen React dengan props, dan menggunakan CSS custom untuk tampilan yang menarik.

**Fitur yang diimplementasikan:**
- Komponen `Header` — menampilkan judul dan subjudul halaman (menggunakan tag `h1` dan `p`)
- Komponen `Card` — menampilkan gambar (`img`), judul (`h3`), kategori, dan deskripsi (`p`) setiap destinasi
- Komponen `Footer` — menampilkan informasi hak cipta (tag `p`)
- Struktur `div` untuk layout dan pembungkus komponen
- Penggunaan **props** untuk meneruskan data ke komponen
- Penggunaan `.map()` untuk me-render daftar data secara dinamis
- Animasi hover pada kartu
- Desain responsif untuk mobile dan desktop

---

## 🗂️ Struktur Folder

```
praktikumreact/
├── public/
│   └── index.html          # HTML utama, root div
├── src/
│   ├── App.js              # Komponen utama & semua komponen
│   ├── App.css             # Styling lengkap dengan animasi
│   ├── index.js            # Entry point React
│   └── index.css           # Reset CSS
├── package.json
└── README.md
```

---

## 🚀 Cara Menjalankan

### 1. Pastikan Node.js sudah terinstall
Buka Command Prompt dan ketik:
```bash
node
```
Jika muncul `Welcome to Node.js vXX.XX.X` berarti sudah terinstall.

> Jika belum, download di: https://nodejs.org/en/download/ (pilih versi LTS)

---

### 2. Clone repository ini
```bash
git clone https://github.com/USERNAME/praktikumreact.git
cd praktikumreact
```

---

### 3. Install dependencies
```bash
npm install
```

---

### 4. Jalankan aplikasi
```bash
npm start
```

Buka browser dan akses: **http://localhost:3000**

---

## 📸 Screenshot Pengerjaan

### Langkah 1 — Membuat project React baru
Buka Command Prompt di folder yang diinginkan, jalankan:
```
npx create-react-app praktikumreact
```
![Screenshot CMD npx create-react-app]

---

### Langkah 2 — Membuka project di VS Code
Setelah project terbuat, buka folder `praktikumreact` di Visual Studio Code.

![Screenshot folder di VS Code]

---

### Langkah 3 — Mengedit file `src/App.js`
Buat komponen `Header`, `Card`, dan `Footer`. Gunakan props untuk meneruskan data. Render komponen `Card` menggunakan `.map()` dari array data destinasi.

![Screenshot kode App.js di VS Code]

---

### Langkah 4 — Mengedit file `src/App.css`
Tambahkan styling CSS untuk layout grid, animasi hover kartu, warna, dan tipografi.

![Screenshot kode App.css di VS Code]

---

### Langkah 5 — Menjalankan dengan `npm start`
```
npm start
```

![Screenshot terminal npm start]

---

### Langkah 6 — Hasil di Browser (localhost:3000)

Tampilan aplikasi menampilkan:
- Header biru dengan judul dan subjudul
- Grid 3 kolom berisi kartu wisata
- Setiap kartu memiliki: gambar, nama tempat, badge kategori, dan deskripsi
- Footer di bagian bawah

![Screenshot hasil di browser]

---

## 🧩 Penjelasan Kode

### Komponen Header
```jsx
function Header(props) {
  return (
    <div className="header">
      <h1>{props.title}</h1>
      <p className="subtitle">{props.subtitle}</p>
    </div>
  );
}
```
Komponen ini menerima `props.title` dan `props.subtitle`, menampilkan tag `h1` dan `p`.

---

### Komponen Card
```jsx
function Card(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} className="card-img" />
      <div className="card-body">
        <h3>{props.name}</h3>
        <p className="card-category">{props.category}</p>
        <p className="card-desc">{props.description}</p>
      </div>
    </div>
  );
}
```
Komponen Card menggunakan tag `div`, `img`, `h3`, dan `p` sesuai ketentuan tugas.

---

### Render Dinamis dengan `.map()`
```jsx
{destinations.map((dest) => (
  <Card
    key={dest.id}
    name={dest.name}
    category={dest.category}
    description={dest.description}
    image={dest.image}
  />
))}
```

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Keterangan |
|-----------|------------|
| React 18 | JavaScript library untuk UI |
| JSX | Sintaks ekstensi JavaScript untuk React |
| CSS3 | Styling & animasi |
| Google Fonts | Font Playfair Display & Lato |
| Node.js | Runtime environment |
| npm | Package manager |

---

## 👤 Informasi Mahasiswa

| | |
|---|---|
| **Nama** | *(Isi nama Anda)* |
| **NIM** | *(Isi NIM Anda)* |
| **Kelas** | *(Isi kelas Anda)* |
| **Mata Kuliah** | Pemrograman Web |
| **Modul** | 14 — React JS |

---

> Tugas dikumpulkan melalui **MyKlass UMY**
