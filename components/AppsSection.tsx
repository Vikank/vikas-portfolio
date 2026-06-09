'use client'

import { motion } from 'framer-motion'

function PlayStoreSVG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 20.5v-17c0-.83 1-.83 1.5-.5l14 8.5c.55.32.55 1.18 0 1.5l-14 8.5c-.5.3-1.5.3-1.5-.5z" />
    </svg>
  )
}

function PulseBadge({
  text,
  color,
  bg,
}: {
  text: string
  color: string
  bg: string
}) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '5px 12px',
        background: bg,
        borderRadius: '9999px',
        marginBottom: '24px',
      }}
    >
      <span
        className="pulse-dot"
        style={{ background: color }}
      />
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.12em',
          color: color,
          textTransform: 'uppercase',
        }}
      >
        {text}
      </span>
    </div>
  )
}

function TagRow({ tags }: { tags: string[] }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
      {tags.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  )
}

export default function AppsSection() {
  return (
    <section
      id="apps"
      style={{
        background: 'var(--bg)',
        padding: '100px 24px',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        scrollMarginTop: '68px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
          <p className="section-label" style={{ marginBottom: '16px' }}>
            — Work
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 700,
              lineHeight: 1.15,
              color: 'var(--text)',
              marginBottom: '16px',
            }}
          >
            Apps I&apos;ve Built
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '16px',
              color: 'var(--text-muted)',
              fontWeight: 400,
            }}
          >
            From mindful utilities to AI-powered listeners.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '28px',
          }}
          className="apps-grid"
        >
          {/* Card 1 — Mantra Jaap Counter */}
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            whileHover={{
              y: -6,
              boxShadow: '0 12px 40px rgba(26,20,16,0.12)',
            }}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '36px',
              cursor: 'default',
              boxShadow: '0 4px 24px rgba(26,20,16,0.06)',
              transition: 'box-shadow 0.3s ease',
            }}
          >
            <PulseBadge
              text="Live on Play Store"
              color="#7A8C68"
              bg="rgba(122,140,104,0.15)"
            />

            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '28px',
                fontWeight: 700,
                color: 'var(--text)',
                marginBottom: '8px',
              }}
            >
              Mantra Jaap Counter
            </h3>

            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                fontSize: '18px',
                color: 'var(--accent)',
                marginBottom: '20px',
              }}
            >
              मंत्र जाप
            </p>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '15px',
                lineHeight: 1.75,
                color: 'var(--text-muted)',
                marginBottom: '28px',
              }}
            >
              Your private, digital sanctuary for daily sadhana. Opens instantly with no
              internet needed, zero distractions, no login, no sign-up, and absolutely no
              data collection. A seamless digital mala experience designed entirely around
              your focus and your practice.
            </p>

            <TagRow tags={['Flutter', 'Offline-First', 'Privacy-First', 'Android']} />

            <a
              id="mantra-app-btn"
              href="https://play.google.com/store/apps/details?id=com.ekavi.mantrajaap"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <PlayStoreSVG />
              Download on Play Store
            </a>
          </motion.article>

          {/* Card 2 — OpenUp */}
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            whileHover={{
              y: -6,
              boxShadow: '0 12px 40px rgba(26,20,16,0.12)',
            }}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '36px',
              cursor: 'default',
              boxShadow: '0 4px 24px rgba(26,20,16,0.06)',
              transition: 'box-shadow 0.3s ease',
            }}
          >
            <PulseBadge
              text="Coming Soon"
              color="#C8922A"
              bg="rgba(200,146,42,0.15)"
            />

            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '28px',
                fontWeight: 700,
                color: 'var(--text)',
                marginBottom: '8px',
              }}
            >
              OpenUp
            </h3>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontStyle: 'italic',
                fontSize: '16px',
                color: 'var(--accent)',
                marginBottom: '20px',
              }}
            >
              A private AI listener
            </p>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '15px',
                lineHeight: 1.75,
                color: 'var(--text-muted)',
                marginBottom: '28px',
              }}
            >
              A calm, private space for honest conversations. Whether you&apos;ve had a great
              day or a difficult one, can&apos;t sleep, feel bored, or just want to think out
              loud — OpenUp listens. No social pressure, no followers, no likes. Just
              conversations. Not a social network or therapy platform — simply a space to
              talk, reflect, and be heard.
            </p>

            <TagRow tags={['Flutter', 'AI', 'Privacy-First', 'Android']} />

            <a
              id="openup-waitlist-btn"
              href="https://groups.google.com/g/openup-testers"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Join the Waitlist
            </a>
          </motion.article>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 768px) {
          .apps-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      ` }} />
    </section>
  )
}
