import { useEffect, useRef } from 'react'
import anime from 'animejs'
const animejs = anime

const Fireworks = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', resize)
    resize()

    const colors = ['#FF6B9D', '#FFD700', '#6BCBFF', '#FFFFFF', '#FF3D00']

    function createParticule(x, y) {
      const p = {}
      p.x = x
      p.y = y
      p.color = colors[animejs.random(0, colors.length - 1)]
      p.radius = animejs.random(2, 4)
      p.endPos = setParticuleDirection(p)
      p.draw = function () {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI, true)
        ctx.fillStyle = p.color
        ctx.fill()
      }
      return p
    }

    function createCircle(x, y) {
      const p = {}
      p.x = x
      p.y = y
      p.color = '#FFFFFF'
      p.radius = 0.1
      p.alpha = .5
      p.lineWidth = 2
      p.draw = function () {
        ctx.globalAlpha = p.alpha
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI, true)
        ctx.lineWidth = p.lineWidth
        ctx.strokeStyle = p.color
        ctx.stroke()
        ctx.globalAlpha = 1
      }
      return p
    }

    function setParticuleDirection(p) {
      const angle = (animejs.random(0, 360) * Math.PI) / 180
      const value = animejs.random(50, 180)
      const radius = [-1, 1][animejs.random(0, 1)] * value
      return {
        x: p.x + radius * Math.PI * Math.cos(angle),
        y: p.y + radius * Math.PI * Math.sin(angle)
      }
    }

    function renderParticule(anim) {
      for (let i = 0; i < anim.animatables.length; i++) {
        anim.animatables[i].target.draw()
      }
    }

    function animateParticules(x, y) {
      const circle = createCircle(x, y)
      const particules = []
      for (let i = 0; i < 30; i++) {
        particules.push(createParticule(x, y))
      }

      animejs.timeline()
        .add({
          targets: particules,
          x: (p) => p.endPos.x,
          y: (p) => p.endPos.y,
          radius: 0.1,
          duration: animejs.random(1200, 1800),
          easing: 'easeOutExpo',
          update: renderParticule
        })
        .add({
          targets: circle,
          radius: animejs.random(80, 160),
          lineWidth: 0,
          alpha: {
            value: 0,
            easing: 'linear',
            duration: animejs.random(600, 800)
          },
          duration: animejs.random(1200, 1800),
          easing: 'easeOutExpo',
          update: renderParticule
        }, 0)
    }

    const render = animejs({
      duration: Infinity,
      update: () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    })

    const autoClick = () => {
      animateParticules(
        animejs.random(0, canvas.width),
        animejs.random(0, canvas.height)
      )
      animationId = setTimeout(autoClick, animejs.random(500, 2000))
    }

    autoClick()

    return () => {
      window.removeEventListener('resize', resize)
      clearTimeout(animationId)
      render.pause()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  )
}

export default Fireworks
