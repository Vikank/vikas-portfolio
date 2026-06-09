'use client'

import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false })

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 } as const,
  animate: { opacity: 1, y: 0 } as const,
  transition: { duration: 0.6, ease: 'easeOut' as const, delay },
})

function PlayStoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 20.5v-17c0-.83 1-.83 1.5-.5l14 8.5c.55.32.55 1.18 0 1.5l-14 8.5c-.5.3-1.5.3-1.5-.5z" />
    </svg>
  )
}

export default function HeroSection() {
  const scrollToApps = () => {
    document.querySelector('#apps')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      style={{
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--bg)',
        paddingTop: '68px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '60px 24px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr',
          alignItems: 'center',
          gap: '48px',
        }}
        className="hero-grid"
      >
        {/* Left: Text */}
        <div style={{ maxWidth: '620px' }}>
          {/* Label */}
          <motion.p
            {...fadeUp(0.1)}
            className="section-label"
            style={{ marginBottom: '20px' }}
          >
            Senior Flutter Developer
          </motion.p>

          {/* Name */}
          <motion.h1
            {...fadeUp(0.25)}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              fontSize: 'clamp(40px, 8vw, 100px)',
              lineHeight: 1.05,
              color: 'var(--text)',
              marginBottom: '28px',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            Vikas Gupta
          </motion.h1>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.4)}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: 1.8,
              color: 'var(--text-muted)',
              marginBottom: '40px',
              maxWidth: '480px',
            }}
          >
            5 years of crafting cross-platform apps across fintech, agritech,
            and edtech. 10+ production apps shipped to Google Play and App Store.
          </motion.p>

          {/* Buttons */}
          <motion.div
            {...fadeUp(0.55)}
            style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
          >
            <button
              id="hero-view-apps-btn"
              onClick={scrollToApps}
              className="btn-outline"
            >
              View My Apps
            </button>
            <a
              id="hero-resume-btn"
              href="https://drive.google.com/file/d/100ePE9ij7lmji1FRtJMx4qlVl2RUYM6L/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right: 3D Canvas — desktop only */}
        <div
          className="hero-canvas-col"
          style={{
            height: '580px',
            position: 'relative',
          }}
        >
          <HeroCanvas />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .hero-canvas-col {
            display: block !important;
          }
        }
        @media (max-width: 1023px) {
          .hero-canvas-col {
            display: none !important;
          }
        }
      ` }} />
    </section>
  )
}
