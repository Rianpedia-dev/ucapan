import { useState, useEffect } from 'react'
import { Heart, Sparkles, ChevronDown } from 'lucide-react'

const Hero = () => {
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsVisible(false)
            } else {
                setIsVisible(true)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <section className="hero">
            <div className="floating-icons">
                <Sparkles className="floating-icon icon-1" size={30} color="#ffd700" />
                <Heart className="floating-icon icon-2" size={25} color="#ff6b9d" />
                <Sparkles className="floating-icon icon-3" size={35} color="#ffd700" />
            </div>

            <h1 className="hero-title">
                Selamat Tahun Baru 2026
                <Heart className="inline-icon" size={40} color="#ff6b9d" fill="#ff6b9d" />
            </h1>
            <p className="hero-subtitle">Untuk Rindi Anggraeini, cahaya di setiap pergantian tahunku…</p>

            <div className={`scroll-indicator ${!isVisible ? 'fade-out' : ''}`}>
                <p>Scroll down</p>
                <ChevronDown className="pulse" size={30} color="#ff6b9d" />
            </div>
        </section>
    )
}

export default Hero
