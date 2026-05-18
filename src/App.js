import React from 'react';
import './App.css';

// Komponen Header
function Header(props) {
  return (
    <div className="header">
      <h1>{props.title}</h1>
      <p className="subtitle">{props.subtitle}</p>
    </div>
  );
}

// Komponen Card untuk menampilkan informasi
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

// Komponen Footer
function Footer() {
  return (
    <div className="footer">
      <p>© 2024 Praktikum React — Pemrograman Web</p>
    </div>
  );
}

// Data destinasi wisata Yogyakarta
const destinations = [
  {
    id: 1,
    name: "Candi Borobudur",
    category: "Wisata Sejarah",
    description:
      "Candi Buddha terbesar di dunia yang dibangun pada abad ke-8. Terletak di Magelang, Jawa Tengah, dekat Yogyakarta.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Borobudur-Nothwest-view.jpg/640px-Borobudur-Nothwest-view.jpg",
  },
  {
    id: 2,
    name: "Keraton Yogyakarta",
    category: "Wisata Budaya",
    description:
      "Istana resmi Kesultanan Ngayogyakarta Hadiningrat yang menjadi pusat budaya Jawa dan masih aktif hingga hari ini.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Kraton_Yogyakarta_-_panoramio.jpg/640px-Kraton_Yogyakarta_-_panoramio.jpg",
  },
  {
    id: 3,
    name: "Pantai Parangtritis",
    category: "Wisata Alam",
    description:
      "Pantai ikonik di sisi selatan Yogyakarta dengan ombak besar dan pemandangan matahari terbenam yang memukau.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Parangtritis_beach.jpg/640px-Parangtritis_beach.jpg",
  },
  {
    id: 4,
    name: "Gunung Merapi",
    category: "Wisata Alam",
    description:
      "Gunung berapi aktif yang menjadi ikon Yogyakarta. Menawarkan wisata jeep, lava tour, dan pemandangan alam yang luar biasa.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Merapi_from_Turgo.jpg/640px-Merapi_from_Turgo.jpg",
  },
  {
    id: 5,
    name: "Malioboro",
    category: "Wisata Belanja",
    description:
      "Jalan legendaris pusat oleh-oleh dan budaya Yogyakarta. Penuh dengan pedagang batik, kerajinan, dan kuliner khas.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Malioboro_Street%2C_Yogyakarta%2C_Indonesia.jpg/640px-Malioboro_Street%2C_Yogyakarta%2C_Indonesia.jpg",
  },
  {
    id: 6,
    name: "Candi Prambanan",
    category: "Wisata Sejarah",
    description:
      "Kompleks candi Hindu terbesar di Indonesia, dibangun pada abad ke-9 dan merupakan Warisan Dunia UNESCO.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Prambanan_temple_2015.jpg/640px-Prambanan_temple_2015.jpg",
  },
];

function App() {
  return (
    <div className="app">
      <Header
        title="🏛️ Wisata Yogyakarta"
        subtitle="Jelajahi keindahan budaya, sejarah, dan alam Kota Istimewa Yogyakarta"
      />

      <div className="section-title">
        <h2>Destinasi Unggulan</h2>
        <p>Temukan tempat-tempat terbaik yang wajib dikunjungi di Yogyakarta</p>
      </div>

      <div className="card-grid">
        {destinations.map((dest) => (
          <Card
            key={dest.id}
            name={dest.name}
            category={dest.category}
            description={dest.description}
            image={dest.image}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default App;
