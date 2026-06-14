import { Terminal } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border-soft)',
      background: 'var(--bg-card)',
      padding: '32px 0',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>
          <span style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <Terminal size={16} />
          </span>
          divyal<span style={{ color: 'var(--accent-emerald)' }}>.dev</span>
        </a>

        <p style={{ color: 'var(--text-muted)', fontSize: 14, fontFamily: 'var(--font-mono)' }}>
          Built with React + Framer Motion · Deployed on Vercel
        </p>

        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          © {new Date().getFullYear()} Divyal Padalkar
        </p>
      </div>
    </footer>
  )
}
