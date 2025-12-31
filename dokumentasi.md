# 📝 Dokumentasi Website Ucapan Selamat Tahun Baru

## 🎯 Deskripsi Proyek
Website frontend untuk mengucapkan selamat tahun baru kepada pacar dengan tampilan menarik, animasi interaktif, dan galeri foto romantis.

---

## 🛠️ Tech Stack
- **React 18** - Library UI
- **Vite** - Build tool & dev server
- **Anime.js** - Library animasi
- **Lucide React** - Icon library
- **CSS3** - Styling & animasi tambahan

---

## 📦 Instalasi & Setup

### 1. Buat Project Baru
```bash
npm create vite@latest newyear-website -- --template react
cd newyear-website
```

### 2. Install Dependencies
```bash
npm install
npm install animejs
npm install lucide-react
```

### 3. Struktur Folder
```
newyear-website/
├── public/
│   └── photos/
│       ├── photo1.jpg
│       ├── photo2.jpg
│       ├── photo3.jpg
│       └── photo4.jpg
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Message.jsx
│   │   ├── Gallery.jsx
│   │   ├── Countdown.jsx
│   │   └── Fireworks.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

---

## 🖼️ Persiapan Foto

### Langkah-langkah:
1. Buat folder `photos` di dalam folder `public`
2. Masukkan 4-6 foto pacar Anda ke folder tersebut
3. Rename foto menjadi: `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, dst
4. Rekomendasi ukuran: 800x800px atau 1200x800px
5. Format: JPG atau PNG

---

## 💻 Kode Lengkap

### 1. File: `src/App.jsx`
```jsx
import { useState, useEffect } from 'react'
import { Heart, Sparkles, Calendar } from 'lucide-react'
import anime from 'animejs'
import './App.css'

function App() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Animasi loading awal
    anime({
      targets: '.loading-heart',
      scale: [0, 1.2, 1],
      rotate: [0, 360],
      duration: 2000,
      easing: 'easeInOutQuad',
      complete: () => setShowContent(true)
    })
  }, [])

  useEffect(() => {
    if (showContent) {
      // Animasi judul masuk
      anime({
        targets: '.hero-title',
        translateY: [-50, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: 200,
        easing: 'easeOutExpo'
      })

      // Animasi floating hearts
      anime({
        targets: '.floating-icon',
        translateY: [
          { value: -10, duration: 1500 },
          { value: 0, duration: 1500 }
        ],
        loop: true,
        easing: 'easeInOutSine',
        delay: anime.stagger(200)
      })
    }
  }, [showContent])

  if (!showContent) {
    return (
      <div className="loading-screen">
        <Heart className="loading-heart" size={100} color="#ff6b9d" fill="#ff6b9d" />
        <p>Loading love...</p>
      </div>
    )
  }

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="floating-icons">
          <Sparkles className="floating-icon icon-1" size={30} color="#ffd700" />
          <Heart className="floating-icon icon-2" size={25} color="#ff6b9d" />
          <Sparkles className="floating-icon icon-3" size={35} color="#ffd700" />
        </div>
        
        <h1 className="hero-title">
          Selamat Tahun Baru 2025
          <Heart className="inline-icon" size={40} color="#ff6b9d" fill="#ff6b9d" />
        </h1>
        <p className="hero-subtitle">Untuk yang paling berharga dalam hidupku</p>
      </section>

      {/* Message Section */}
      <section className="message-section">
        <div className="message-card">
          <Calendar className="message-icon" size={50} color="#ff6b9d" />
          <h2>Sayangku,</h2>
          <p>
            Di tahun baru ini, aku berharap kita bisa terus bersama, 
            menciptakan kenangan-kenangan indah seperti yang sudah kita lalui. 
            Terima kasih sudah menjadi bagian terpenting dalam hidupku.
          </p>
          <p>
            Semoga tahun 2025 membawa kebahagiaan, kesehatan, dan kesuksesan 
            untuk kita berdua. Aku mencintaimu lebih dari apapun!
          </p>
          <div className="signature">
            <Heart size={20} color="#ff6b9d" fill="#ff6b9d" />
            <span>Dengan cinta,</span>
            <span className="name">[Nama Anda]</span>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <h2 className="gallery-title">
          <Sparkles size={30} color="#ffd700" />
          Kenangan Kita
          <Sparkles size={30} color="#ffd700" />
        </h2>
        <div className="gallery-grid">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="gallery-item" data-index={num}>
              <img 
                src={`/photos/photo${num}.jpg`} 
                alt={`Memory ${num}`}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/400x400/ff6b9d/ffffff?text=Photo+${num}`
                }}
              />
              <div className="gallery-overlay">
                <Heart size={40} color="white" fill="white" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Countdown Section */}
      <section className="countdown-section">
        <h3>Kita sudah bersama</h3>
        <div className="countdown">
          <div className="countdown-item">
            <span className="countdown-number">365</span>
            <span className="countdown-label">Hari</span>
          </div>
          <Heart className="countdown-heart" size={30} color="#ff6b9d" fill="#ff6b9d" />
          <div className="countdown-item">
            <span className="countdown-number">∞</span>
            <span className="countdown-label">Cinta</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Made with <Heart className="footer-heart" size={16} fill="#ff6b9d" /> for you</p>
        <p className="footer-year">2025</p>
      </footer>
    </div>
  )
}

export default App
```

### 2. File: `src/App.css`
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  color: white;
  overflow-x: hidden;
}

.app {
  min-height: 100vh;
  padding: 20px;
}

/* Loading Screen */
.loading-screen {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.loading-heart {
  filter: drop-shadow(0 0 20px rgba(255, 107, 157, 0.5));
}

/* Hero Section */
.hero {
  text-align: center;
  padding: 80px 20px;
  position: relative;
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.floating-icons {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  pointer-events: none;
}

.floating-icon {
  position: absolute;
  filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
}

.icon-1 {
  top: 10%;
  left: 10%;
}

.icon-2 {
  top: 30%;
  right: 15%;
}

.icon-3 {
  bottom: 20%;
  left: 20%;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 20px;
  text-shadow: 2px 2px 20px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

.inline-icon {
  animation: heartbeat 1.5s infinite;
}

@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  25% { transform: scale(1.2); }
  50% { transform: scale(1); }
}

.hero-subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
  font-style: italic;
}

/* Message Section */
.message-section {
  max-width: 800px;
  margin: 60px auto;
  padding: 0 20px;
}

.message-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.message-icon {
  display: block;
  margin: 0 auto 20px;
}

.message-card h2 {
  font-size: 2rem;
  margin-bottom: 20px;
  color: #ffd700;
}

.message-card p {
  font-size: 1.2rem;
  line-height: 1.8;
  margin-bottom: 20px;
  text-align: justify;
}

.signature {
  margin-top: 40px;
  text-align: right;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.signature .name {
  font-weight: bold;
  font-size: 1.3rem;
  color: #ffd700;
}

/* Gallery Section */
.gallery-section {
  max-width: 1200px;
  margin: 80px auto;
  padding: 0 20px;
}

.gallery-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.gallery-item {
  position: relative;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease;
  cursor: pointer;
}

.gallery-item:hover {
  transform: scale(1.05) rotate(2deg);
}

.gallery-item img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}

.gallery-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 107, 157, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-item:hover .gallery-overlay {
  opacity: 1;
}

/* Countdown Section */
.countdown-section {
  max-width: 600px;
  margin: 80px auto;
  text-align: center;
  padding: 0 20px;
}

.countdown-section h3 {
  font-size: 2rem;
  margin-bottom: 30px;
  color: #ffd700;
}

.countdown {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.countdown-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.countdown-number {
  font-size: 4rem;
  font-weight: bold;
  color: #ffd700;
}

.countdown-label {
  font-size: 1.2rem;
  opacity: 0.9;
}

.countdown-heart {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.3);
    opacity: 0.7;
  }
}

/* Footer */
.footer {
  text-align: center;
  padding: 40px 20px;
  margin-top: 60px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.footer p {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 10px;
}

.footer-heart {
  animation: heartbeat 1.5s infinite;
}

.footer-year {
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffd700;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .message-card {
    padding: 30px 20px;
  }
  
  .message-card p {
    font-size: 1rem;
  }
  
  .gallery-grid {
    grid-template-columns: 1fr;
  }
  
  .countdown {
    flex-direction: column;
    gap: 20px;
  }
  
  .countdown-number {
    font-size: 3rem;
  }
}
```

### 3. File: `src/main.jsx`
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### 4. File: `src/index.css`
```css
:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;
}

body {
  margin: 0;
  min-height: 100vh;
}

#root {
  width: 100%;
}
```

---

## 🎨 Customisasi

### Mengubah Warna
Di `App.css`, ubah variabel warna:
```css
/* Background gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);

/* Warna accent */
color: #ffd700; /* Gold */
color: #ff6b9d; /* Pink */
```

### Mengubah Teks
Di `App.jsx`, ubah teks pada:
- `hero-title`: Judul utama
- `hero-subtitle`: Subjudul
- Section `message-card`: Pesan ucapan
- `.signature .name`: Nama Anda

### Menambah/Mengurangi Foto
Ubah angka loop di `App.jsx`:
```jsx
{[1, 2, 3, 4, 5, 6].map((num) => ( // Tambahkan angka sesuai jumlah foto
```

---

## 🚀 Menjalankan Project

### Development Mode
```bash
npm run dev
```
Buka browser di: `http://localhost:5173`

### Build untuk Production
```bash
npm run build
```
File hasil build ada di folder `dist/`

---

## 📤 Deploy Website

### Option 1: Netlify (Gratis)
1. Push code ke GitHub
2. Buka [netlify.com](https://www.netlify.com)
3. Connect repository
4. Deploy otomatis

### Option 2: Vercel (Gratis)
1. Push code ke GitHub
2. Buka [vercel.com](https://vercel.com)
3. Import project
4. Deploy

### Option 3: GitHub Pages
```bash
npm install --save-dev gh-pages
```

Tambahkan di `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Deploy:
```bash
npm run deploy
```

---

## 🎯 Fitur Animasi

### Animasi yang Diterapkan:
1. **Loading Heart** - Heart yang berputar saat loading
2. **Floating Icons** - Icon yang melayang naik turun
3. **Hero Title** - Slide in dari atas
4. **Heartbeat** - Detak jantung pada icon
5. **Hover Effect** - Zoom dan rotate pada galeri
6. **Pulse Effect** - Efek berdenyut pada countdown heart

### Menambah Animasi Custom
Contoh menggunakan Anime.js:
```javascript
anime({
  targets: '.element-class',
  translateX: 250,
  rotate: '1turn',
  duration: 2000,
  easing: 'easeInOutQuad'
})
```

---

## 🐛 Troubleshooting

### Foto tidak muncul
- Pastikan foto ada di folder `public/photos/`
- Cek nama file: `photo1.jpg`, `photo2.jpg`, dst
- Cek format file (JPG/PNG)

### Animasi tidak jalan
- Pastikan Anime.js sudah terinstall: `npm install animejs`
- Cek console browser untuk error

### Build error
```bash
rm -rf node_modules
npm install
npm run build
```


