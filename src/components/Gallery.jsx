import { Sparkles, Heart } from 'lucide-react'

// Import semua foto dari assets
const images = import.meta.glob('../assets/*.{png,jpg,jpeg,JPG,JPEG}', { eager: true })
const photoList = Object.values(images).map(img => img.default || img)

const Gallery = () => {
    return (
        <section className="gallery-section">
            <h2 className="gallery-title">
                <Sparkles size={30} color="#ffd700" />
                Kenangan Kita
                <Sparkles size={30} color="#ffd700" />
            </h2>
            <div className="gallery-grid">
                {photoList.map((photo, index) => (
                    <div key={index} className="gallery-item" data-index={index + 1}>
                        <img
                            src={photo}
                            alt={`Memory ${index + 1}`}
                            loading="lazy"
                        />
                        <div className="gallery-overlay">
                            <Heart size={40} color="white" fill="white" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Gallery
