'use client'

import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ─────────────────────────── DATA ─────────────────────────── */
interface AppLink {
  label: string
  url: string
  icon: string // emoji fallback
  downloads?: string
}

interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  domain: string
  domainColor: string
  domainBg: string
  about: string
  apps: AppLink[]
  tags: string[]
}

const experiences: Experience[] = [
  {
    id: 'gadget-guruz',
    company: 'Gadget Guruz',
    role: 'Senior Flutter Developer',
    period: 'Jan 2025 – Present',
    location: 'New Delhi',
    domain: 'On-Demand Services',
    domainColor: '#B5622A',
    domainBg: 'rgba(181,98,42,0.12)',
    about:
      'IoT-powered device repair marketplace connecting customers with technicians for doorstep, pickup & onsite repairs — standardising the fragmented ₹20,000 Cr Indian repair industry.',
    apps: [
      {
        label: 'Serkit Customer',
        url: 'https://play.google.com/store/apps/details?id=com.gadgetguruz.com',
        icon: '🔧',
        downloads: '500+',
      },
      {
        label: 'Serkit Partner',
        url: 'https://play.google.com/store/apps/details?id=com.gadgetguruzpartner',
        icon: '🤝',
        downloads: '1k+',
      },
    ],
    tags: ['Flutter', 'WebSocket', 'AI Chatbot', 'GetX', 'MoEngage', 'CI/CD'],
  },
  {
    id: 'access-assist',
    company: 'Access Assist',
    role: 'Senior Flutter Developer',
    period: 'Sep 2023 – Dec 2024',
    location: 'Delhi',
    domain: 'AgriTech',
    domainColor: '#7A8C68',
    domainBg: 'rgba(122,140,104,0.12)',
    about:
      'AgriSarathi is a unified digital platform empowering Indian farmers & FPOs with ML-powered crop disease detection, real-time weather monitoring, and market linkages for last-mile agri services.',
    apps: [
      {
        label: 'AgriSarathi',
        url: 'https://play.google.com/store/apps/details?id=com.agrisarathi',
        icon: '🌾',
        downloads: '100+',
      },
    ],
    tags: ['Flutter', 'Django REST', 'ML APIs', 'Hive', 'Offline-First', 'GetX'],
  },
  {
    id: 'lal10',
    company: 'Lal10',
    role: 'Mobile Application Developer',
    period: 'Nov 2022 – Aug 2023',
    location: 'Noida',
    domain: 'B2B / Supply Chain',
    domainColor: '#C8922A',
    domainBg: 'rgba(200,146,42,0.12)',
    about:
      'B2B cloud factory connecting Indian MSMEs, artisans & textile manufacturers with global brands — digitising the end-to-end order lifecycle from design through dispatch.',
    apps: [
      {
        label: 'Lal10 For Brands',
        url: 'https://play.google.com/store/apps/details?id=com.buyerapp',
        icon: '🏭',
        downloads: '100+',
      },
      {
        label: 'Lal10 For Manufacturers',
        url: 'https://play.google.com/store/apps/details?id=com.lal10.manufacturerapp',
        icon: '📦',
        downloads: '100+',
      },
    ],
    tags: ['Flutter', 'AWS EC2', 'Docker', 'Fastlane', 'Mixpanel', 'Sentry', 'CodePush'],
  },
  {
    id: 'stockdaddy',
    company: 'StockDaddy',
    role: 'Mobile Application Developer',
    period: 'Jan 2022 – Oct 2022',
    location: 'Gurgaon',
    domain: 'FinTech · EdTech',
    domainColor: '#6B7CC8',
    domainBg: 'rgba(107,124,200,0.12)',
    about:
      'Fintech + edtech hybrid platform making stock market education accessible in 8+ languages — with real-time ticker, live classes via Zoom, HD course streaming, and secure Juspay payments.',
    apps: [
      {
        label: 'StockDaddy',
        url: 'https://play.google.com/store/apps/details?id=com.easemytrades.stockdaddy',
        icon: '📈',
        downloads: '100k+',
      },
    ],
    tags: ['Flutter', 'GraphQL', 'WebSocket', 'Zoom SDK', 'Vimeo SDK', 'Juspay'],
  },
  {
    id: 'dhwani-ris',
    company: 'Dhwani RIS',
    role: 'Flutter Developer',
    period: 'Oct 2021 – Jan 2022',
    location: 'Gurgaon',
    domain: 'EdTech · Social Impact',
    domainColor: '#8C6868',
    domainBg: 'rgba(140,104,104,0.12)',
    about:
      "Research & Information Systems firm building inclusive digital solutions for social impact — including Walmart/Flipkart's MSME upskilling platform and health-education apps for the Population Foundation of India.",
    apps: [
      {
        label: 'Walmart Vriddhi',
        url: 'https://play.google.com/store/apps/details?id=com.walmart.vriddhi',
        icon: '🎓',
        downloads: '50k+',
      },
      {
        label: 'Educately',
        url: 'https://play.google.com/store/apps/details?id=com.educately.org',
        icon: '❤️',
        downloads: '1k+',
      },
    ],
    tags: ['Flutter', 'REST APIs', 'YouTube Player', 'Multilingual', 'Accessibility'],
  },
]

/* ─────────────────────────── CURSOR DOT ─────────────────────────── */
function CursorDot({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: '#1A1410',
            pointerEvents: 'none',
            zIndex: 9999,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="cursor-dot-el"
        />
      )}
    </AnimatePresence>
  )
}

/* ─────────────────────────── APP PILL ─────────────────────────── */
function AppPill({ app }: { app: AppLink }) {
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '5px 12px',
        background: 'var(--bg)',
        border: '1px solid var(--border)',
        borderRadius: '9999px',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '12px',
        fontWeight: 400,
        color: 'var(--text-muted)',
        textDecoration: 'none',
        transition: 'border-color 0.2s, color 0.2s, background 0.2s',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
      }}
      className="app-pill"
    >
      <span style={{ fontSize: '13px' }}>{app.icon}</span>
      {app.label}
      {app.downloads && (
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '10px',
            fontWeight: 600,
            padding: '2px 6px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            color: 'var(--text)',
            marginLeft: '2px',
          }}
        >
          {app.downloads}
        </span>
      )}
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5M9.5 2.5V7" />
      </svg>
    </a>
  )
}

/* ─────────────────────────── EXP CARD ─────────────────────────── */
function ExpCard({ exp }: { exp: Experience }) {
  return (
    <motion.div
      className="exp-card"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '20px',
        padding: '36px 40px',
        boxShadow: '0 4px 24px rgba(26,20,16,0.06)',
        width: '100%',
        maxWidth: '800px',
        position: 'relative',
        overflow: 'hidden',
        margin: '0 auto',
      }}
    >
        {/* Subtle top accent line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: exp.domainColor,
            borderRadius: '20px 20px 0 0',
            opacity: 0.6,
          }}
        />

        {/* Domain badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            background: exp.domainBg,
            borderRadius: '9999px',
            marginBottom: '20px',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: exp.domainColor,
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              color: exp.domainColor,
              textTransform: 'uppercase',
            }}
          >
            {exp.domain}
          </span>
        </div>

        {/* Company + Period */}
        <div style={{ marginBottom: '4px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '22px',
              fontWeight: 700,
              color: 'var(--text)',
              lineHeight: 1.2,
            }}
          >
            {exp.company}
          </h3>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '11px',
              fontWeight: 500,
              color: 'var(--text-muted)',
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
              marginTop: '4px',
              padding: '3px 10px',
              background: 'rgba(214,207,196,0.35)',
              borderRadius: '4px',
            }}
          >
            {exp.period}
          </span>
        </div>

        {/* Role + Location */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--accent)',
            marginBottom: '16px',
            letterSpacing: '0.02em',
          }}
        >
          {exp.role} · {exp.location}
        </p>

        {/* About */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '14px',
            lineHeight: 1.75,
            color: 'var(--text-muted)',
            marginBottom: '20px',
          }}
        >
          {exp.about}
        </p>

        {/* App Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
          {exp.apps.map((app) => (
            <AppPill key={app.label} app={app} />
          ))}
        </div>

        {/* Tech Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {exp.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
    </motion.div>
  )
}

/* ─────────────────────────── MAIN SECTION ─────────────────────────── */
export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{
        background: 'var(--bg)',
        padding: '100px 24px 60px',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        scrollMarginTop: '68px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p className="section-label" style={{ marginBottom: '16px' }}>
            — Experience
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
            Where I&apos;ve Worked
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '16px',
              color: 'var(--text-muted)',
              fontWeight: 400,
              maxWidth: '480px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            5 years across on-demand services, agritech, B2B supply chain, fintech, and social-impact edtech.
          </p>
        </motion.div>

        {/* Tabbed interface */}
        <div className="exp-container">
          <div className="exp-tabs">
            {experiences.map((exp, i) => (
              <button
                key={exp.id}
                onClick={() => setActiveIndex(i)}
                className={`exp-tab ${i === activeIndex ? 'active' : ''}`}
                style={{
                  '--domain-color': exp.domainColor,
                } as React.CSSProperties}
              >
                {exp.company}
              </button>
            ))}
          </div>

          <div className="exp-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <ExpCard exp={experiences[activeIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          /* App pill hover */
          .app-pill:hover {
            border-color: var(--accent-light);
            color: var(--text);
            background: var(--surface);
          }

          .exp-container {
            display: flex;
            align-items: flex-start;
            gap: 40px;
            max-width: 900px;
            margin: 0 auto;
          }

          .exp-tabs {
            display: flex;
            flex-direction: column;
            width: 220px;
            flex-shrink: 0;
            border-left: 2px solid var(--border);
            position: relative;
          }

          .exp-tab {
            padding: 16px 20px;
            text-align: left;
            background: transparent;
            border: none;
            font-family: 'DM Sans', sans-serif;
            font-size: 15px;
            font-weight: 500;
            color: var(--text-muted);
            cursor: pointer;
            transition: all 0.2s;
            position: relative;
          }

          .exp-tab:hover {
            background: rgba(255,255,255,0.02);
            color: var(--text);
          }

          .exp-tab.active {
            color: var(--domain-color);
            background: rgba(255,255,255,0.03);
          }

          /* Active tab line */
          .exp-tab.active::before {
            content: '';
            position: absolute;
            left: -2px;
            top: 0;
            bottom: 0;
            width: 2px;
            background: var(--domain-color);
            transition: background 0.3s;
          }

          .exp-content {
            flex-grow: 1;
            min-height: 420px;
          }

          @media (max-width: 768px) {
            .exp-container {
              flex-direction: column;
              gap: 24px;
            }
            .exp-tabs {
              width: 100%;
              flex-direction: row;
              border-left: none;
              border-bottom: 2px solid var(--border);
              overflow-x: auto;
              white-space: nowrap;
              -webkit-overflow-scrolling: touch;
            }
            .exp-tab {
              padding: 12px 20px;
              text-align: center;
            }
            .exp-tab.active::before {
              left: 0;
              right: 0;
              bottom: -2px;
              top: auto;
              width: 100%;
              height: 2px;
            }
            .exp-card {
              padding: 28px 24px !important;
            }
            .exp-content {
              min-height: auto;
              width: 100%;
            }
          }
        `
      }} />
    </section>
  )
}
