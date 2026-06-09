export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '14px',
          fontWeight: 400,
          color: 'var(--text-muted)',
          letterSpacing: '0.02em',
        }}
      >
        © 2025 Vikas Gupta · Flutter Developer · Delhi, India
      </p>
    </footer>
  )
}
