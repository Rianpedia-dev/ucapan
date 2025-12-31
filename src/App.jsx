import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'
import anime from 'animejs'
const animejs = anime
import Hero from './components/Hero'
import Message from './components/Message'
import Gallery from './components/Gallery'
import Countdown from './components/Countdown'
import Fireworks from './components/Fireworks'
import './App.css'

function App() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Animasi loading awal
    const animation = animejs({
      targets: '.loading-heart',
      scale: [0, 1.2, 1],
      rotate: [0, 360],
      duration: 2000,
      easing: 'easeInOutQuad',
      complete: () => {
        setShowContent(true)
      }
    })

    return () => animation.pause()
  }, [])

  useEffect(() => {
    if (showContent) {
      // Animasi judul masuk
      animejs({
        targets: '.hero-title',
        translateY: [-50, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: 200,
        easing: 'easeOutExpo'
      })

      // Animasi floating icons
      animejs({
        targets: '.floating-icon',
        translateY: [
          { value: -10, duration: 1500 },
          { value: 0, duration: 1500 }
        ],
        loop: true,
        easing: 'easeInOutSine',
        delay: animejs.stagger(200)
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
      <Fireworks />

      {/* Hero Section */}
      <Hero />

      {/* Message Section */}
      <Message />

      {/* Gallery Section */}
      <Gallery />

      {/* Countdown Section */}
      <Countdown />

      {/* Footer */}
      <footer className="footer">
        <p>Made with <Heart className="footer-heart" size={16} fill="#ff6b9d" /> for you</p>
        <p className="footer-year">2026</p>
      </footer>
    </div>
  )
}

export default App