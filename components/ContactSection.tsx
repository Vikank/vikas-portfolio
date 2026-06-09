'use client'

import { motion, type Variants } from 'framer-motion'
import { Mail, FileText, FileDown } from 'lucide-react'
import React from 'react'

// Inline SVG icons for brands not in lucide-react v1
function LinkedInIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function GitHubIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

type IconFn = (props: { size?: number; color?: string }) => React.ReactElement

interface ContactItem {
  id: string
  Icon: IconFn
  label: string
  text: string
  href: string
}

const contacts: ContactItem[] = [
  {
    id: 'contact-email',
    Icon: ({ size = 18, color = 'currentColor' }) => <Mail size={size} color={color} strokeWidth={1.75} />,
    label: 'Email',
    text: 'Vikank9891@gmail.com',
    href: 'mailto:Vikank9891@gmail.com',
  },
  {
    id: 'contact-linkedin',
    Icon: LinkedInIcon,
    label: 'LinkedIn',
    text: 'linkedin.com/in/vikankvikasgupta',
    href: 'https://www.linkedin.com/in/vikankvikasgupta/',
  },
  {
    id: 'contact-github',
    Icon: GitHubIcon,
    label: 'GitHub',
    text: 'github.com/Vikank',
    href: 'https://github.com/Vikank',
  },
  {
    id: 'contact-resume',
    Icon: ({ size = 18, color = 'currentColor' }) => <FileText size={size} color={color} strokeWidth={1.75} />,
    label: 'Resume',
    text: 'View / Download Resume',
    href: 'https://drive.google.com/file/d/100ePE9ij7lmji1FRtJMx4qlVl2RUYM6L/view?usp=sharing',
  },
]

const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const rowVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export default function ContactSection() {
  return (
    <section
      id="contact"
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
          maxWidth: '600px',
          margin: '0 auto',
          width: '100%',
          textAlign: 'center',
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="section-label" style={{ marginBottom: '16px' }}>
            — Contact
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 700,
              lineHeight: 1.15,
              color: 'var(--text)',
              marginBottom: '20px',
            }}
          >
            Let&apos;s Work Together
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '16px',
              color: 'var(--text-muted)',
              lineHeight: 1.7,
              marginBottom: '56px',
            }}
          >
            Open to senior Flutter roles, freelance projects, and interesting collaborations.
          </p>
        </motion.div>

        {/* Contact Rows */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0',
            marginBottom: '48px',
          }}
        >
          {contacts.map(({ id, Icon, label, text, href }) => (
            <motion.a
              key={id}
              id={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              variants={rowVariant}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                padding: '20px 0',
                borderBottom: '1px solid var(--border)',
                textDecoration: 'none',
                textAlign: 'left',
              }}
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {/* Icon */}
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(181, 98, 42, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={18} color="var(--accent)" />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginBottom: '2px',
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '15px',
                    fontWeight: 400,
                    color: 'var(--text)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {text}
                </p>
              </div>

              {/* Arrow */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flexShrink: 0 }}
              >
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </motion.a>
          ))}
        </motion.div>

        {/* Big CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.5 }}
        >
          <a
            id="contact-download-resume-btn"
            href="https://drive.google.com/file/d/100ePE9ij7lmji1FRtJMx4qlVl2RUYM6L/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: '16px 40px', fontSize: '15px' }}
          >
            <FileDown size={18} />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}
