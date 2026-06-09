'use client'

import { motion, type Variants } from 'framer-motion'

const skills = [
  'Flutter', 'Dart', 'Firebase', 'Android', 'iOS', 'REST APIs',
  'Bloc', 'Riverpod', 'GetX', 'Git', 'CI/CD', 'Node.js', 'Figma'
]

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '10+', label: 'Apps Shipped' },
  { value: '4', label: 'Industry Domains' },
]

const sectionVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
}

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
}

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        background: 'var(--surface)',
        padding: '100px 24px',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        scrollMarginTop: '68px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '72px',
          alignItems: 'start',
        }}
        className="about-grid"
      >
        {/* Left — Bio */}
        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="section-label" style={{ marginBottom: '16px' }}>
            — About Me
          </p>
          <span className="section-title-line" />
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.2,
              color: 'var(--text)',
              marginBottom: '28px',
            }}
          >
            Building apps that matter.
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: 1.85,
              color: 'var(--text-muted)',
              marginBottom: '20px',
            }}
          >
            I&apos;m a Senior Flutter Developer with 5 years of cross-platform mobile
            development experience. I&apos;ve worked across fintech, agritech, edtech, and
            on-demand service domains — shipping 10+ production apps to Google Play and
            the App Store.
          </p>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: 1.85,
              color: 'var(--text-muted)',
            }}
          >
            I care about clean architecture, maintainable codebases, and building products
            that solve real problems. When I&apos;m not writing Flutter, I&apos;m building side
            projects that explore privacy-first design and mindful technology.
          </p>
        </motion.div>

        {/* Right — Skills + Stats */}
        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Tech Stack */}
          <p
            className="section-label"
            style={{ marginBottom: '20px' }}
          >
            Tech Stack
          </p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '56px',
            }}
          >
            {skills.map((skill) => (
              <motion.span
                key={skill}
                variants={itemVariant}
                className="skill-chip"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          {/* Stats */}
          <div
            className="stats-grid"
            style={{
              display: 'grid',
              gap: '20px',
            }}
          >
            {stats.map(({ value, label }) => (
              <motion.div
                key={label}
                variants={itemVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{
                  padding: '24px 20px',
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  textAlign: 'center',
                  boxShadow: '0 4px 24px rgba(26,20,16,0.05)',
                }}
              >
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(32px, 5vw, 44px)',
                    fontWeight: 700,
                    color: 'var(--accent)',
                    lineHeight: 1,
                    marginBottom: '8px',
                  }}
                >
                  {value}
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '12px',
                    fontWeight: 400,
                    color: 'var(--text-muted)',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  {label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 1024px) {
          .about-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        .stats-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 767px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      ` }} />
    </section>
  )
}
