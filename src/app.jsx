import React from 'react';

// 1. Komponen Header dengan Modifikasi Class Bootstrap
function Header(props) {
  return (
    <div className="header text-center py-5 mb-5 bg-dark text-white rounded-bottom shadow-lg position-relative overflow-hidden" style={{
      backgroundImage: 'linear-gradient(rgba(26, 60, 94, 0.85), rgba(26, 60, 94, 0.95)), url("https://images.unsplash.com/photo-1601999109332-542b18dbec57?q=80&w=1200&auto=format&fit=crop")',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="container py-3 position-relative z-index-1">
        <h1 className="display-4 fw-bold tracking-wide text-uppercase mb-2 text-warning">{props.title}</h1>
        <p className="subtitle lead fs-5 text-light opacity-90 mx-auto max-w-2xl">{props.subtitle}</p>
      </div>
    </div>
  );
}

// 2. Komponen Card dengan Modifikasi Layout dan Desain Elegan
function Card(props) {
  return (
    <div className="card h-100 border-0 shadow-sm hover-shadow transition-all duration-300 rounded-3 overflow-hidden bg-white">
      <div className="position-relative overflow-hidden" style={{ height: '220px' }}>
        <img 
          src={props.image} 
          alt={props.name} 
          className="card-img w-100 h-100 object-fit-cover transition-transform duration-500" 
          style={{ transition: 'transform 0.3s ease' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <span className="position-absolute top-0 end-0 bg-warning text-dark px-3 py-1 m-3 rounded-pill fw-semibold small shadow-sm">
          {props.category}
        </span>
      </div>
      <div className="card-body p-4 d-flex flex-col justify-content-between">
        <div>
          <h3 className="h5 card-title fw-bold text-dark mb-3 line-clamp-1">{props.name}</h3>
          <p className="card-desc text-muted small lh-relaxed mb-0">{props.description}</p>
        </div>
      </div>
    </div>
  );
}

// 3. Komponen Utama App yang Menampung Data & Melakukan Mapping
export default function App() {
  // Data dummy destinasi wisata Yogyakarta untuk melengkapi fungsi .map() kamu
  const destinations = [
    {
      id: 1,
      name: "Candi Prambanan",
      category: "Budaya",
      description: "Kemegahan mahakarya relief Hindu abad ke-9 yang berdiri kokoh menantang langit, menawarkan panorama matahari terbenam yang magis.",
      image: "https://images.unsplash.com/photo-1625736100171-8bc6028b030e?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Pantai Parangtritis",
      category: "Alam",
      description: "Garis pantai selatan yang legendaris dengan gumuk pasir, deburan ombak besar yang dramatis, serta hamparan mitos samudera yang memikat.",
      image: "https://images.unsplash.com/photo-1571406183379-05e81d7cc91e?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Jalan Malioboro",
      category: "Belanja",
      description: "Jantung kehangatan kota Yogyakarta. Pusat cenderamata lokal, musik jalanan, kuliner angkringan, dan hiruk-pikuk romansa budaya Jawa.",
      image: "https://images.unsplash.com/photo-1604999333679-b86d54738315?q=80&w=500&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-light min-vh-screen pb-5">
      {/* Memanggil Komponen Header */}
      <Header 
        title="Wisata Yogyakarta" 
        subtitle="Jelajahi keindahan budaya, keajaiban alam, dan kehangatan romansa di setiap sudut kota istimewa." 
      />

      {/* Main Content Area */}
      <div className="container px-4">
        <div className="row g-4 justify-content-center">
          {/* Looping data menggunakan fungsi .map() sesuai perintah tugas */}
          {destinations.map((dest) => (
            <div className="col-12 col-md-6 col-lg-4" key={dest.id}>
              <Card
                name={dest.name}
                category={dest.category}
                description={dest.description}
                image={dest.image}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}